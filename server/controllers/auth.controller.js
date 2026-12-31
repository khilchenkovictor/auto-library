import path from 'node:path';
import { prisma } from '../database/db.js';
import { config } from '../config.js';
import { z } from 'zod';
import { 
    hashPassword, 
    comparePassword, 
    DUMMY_HASH 
} from '../utils/password.js';
import {
    signAccessToken,
    generateRefreshToken,
    hashToken,
} from '../utils/tokens.js';
import { 
    setAuthCookies, 
    clearAuthCookies 
} from '../utils/cookies.js';
import { 
    registerSchema, 
    loginSchema,
    updateProfileSchema
} from '../validation/auth.schema.js';
import { removeUploadedFile } from '../utils/files.js';

function publicUser(user) {
    const { id, name, username, email, role, avatar, createdAt } = user;
    return { id, name, username, email, role, avatar, createdAt };
}

async function startSession(req, res, user) {
    const refreshToken = generateRefreshToken();

    await prisma.refreshToken.create({
        data: {
            tokenHash: hashToken(refreshToken),
            userId: user.id,
            expiresAt: new Date(Date.now() + config.refreshTtlMs),
            userAgent: req.get('user-agent')?.slice(0, 255),
            ip: req.ip,
        },
    });

    setAuthCookies(res, {
        accessToken: signAccessToken(user),
        refreshToken,
    });
}

export async function register(req, res, next) {
    try {
        const parsed = registerSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                message: 'Invalid data',
                errors: z.flattenError(parsed.error).fieldErrors,
            });
        }
        const { name, username, email, password } = parsed.data;

        const existing = await prisma.user.findFirst({
            where: { OR: [{ email }, { username }] },
            select: { email: true },
        });
        if (existing) {
            return res.status(409).json({
                message: 'A user with these details already exists',
            });
        }

        const passwordHash = await hashPassword(password);
        const user = await prisma.user.create({
            data: { name, username, email, passwordHash },
        });

        await startSession(req, res, user);
        res.status(201).json({ user: publicUser(user) });
    } catch (error) {
        if (error.code === 'P2002') {
            return res.status(409).json({
                message: 'A user with these details already exists',
            });
        }
        next(error);
    }
}

export async function login(req, res, next) {
    try {
        const parsed = loginSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({ message: 'Invalid data' });
        }
        const { email, password } = parsed.data;

        const user = await prisma.user.findUnique({ where: { email } });

        const hash = user ? user.passwordHash : DUMMY_HASH;
        const isValid = await comparePassword(password, hash);

        if (!user || !isValid) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        await startSession(req, res, user);
        res.json({ user: publicUser(user) });
    } catch (error) {
        next(error);
    }
}

export async function refresh(req, res, next) {
    try {
        const token = req.cookies.refreshToken;
        if (!token) return res.status(401).json({ message: 'Unauthorized' });

        const stored = await prisma.refreshToken.findUnique({
            where: { tokenHash: hashToken(token) },
            include: { user: true },
        });

        if (!stored) {
            clearAuthCookies(res);
            return res.status(401).json({ message: 'Unauthorized' });
        }

        if (stored.revokedAt) {
            await prisma.refreshToken.updateMany({
                where: { userId: stored.userId, revokedAt: null },
                data: { revokedAt: new Date() },
            });
            clearAuthCookies(res);
            return res.status(401).json({ message: 'Unauthorized' });
        }

        if (stored.expiresAt < new Date()) {
            clearAuthCookies(res);
            return res.status(401).json({ message: 'Session expired' });
        }

        await prisma.refreshToken.update({
            where: { id: stored.id },
            data: { revokedAt: new Date() },
        });

        await startSession(req, res, stored.user);
        res.json({ user: publicUser(stored.user) });
    } catch (error) {
        next(error);
    }
}

export async function logout(req, res, next) {
    try {
        const token = req.cookies.refreshToken;
        if (token) {
            await prisma.refreshToken.updateMany({
                where: { tokenHash: hashToken(token), revokedAt: null },
                data: { revokedAt: new Date() },
            });
        }
        clearAuthCookies(res);
        res.status(204).end();
    } catch (error) {
        next(error);
    }
}

export async function profile(req, res, next) {
    try {
        const user = await prisma.user.findUnique({ where: { id: req.user.id } });
        if (!user) return res.status(401).json({ message: 'Unauthorized' });
        res.json({ user: publicUser(user) });
    } catch (error) {
        next(error);
    }
}

export async function updateProfile(req, res, next) {
    try {
        const parsed = updateProfileSchema.safeParse(req.body);

        if (!parsed.success) {
            return res.status(400).json({
                message: 'Invalid data',
                errors: z.flattenError(parsed.error).fieldErrors,
            });
        }

        const user = await prisma.user.update({
            where: { id: req.user.id },
            data: {
                name: parsed.data.name,
                username:parsed.data.username
            },
        });

        res.json({ user: publicUser(user) });
    } catch (error) {
        if (error.code === 'P2002') {
            return res.status(409).json({
                message: 'Username is already taken',
                errors: {
                    username: ['Username is already taken'],
                },
            });
        }

        if (error.code === 'P2025') {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        next(error);
    }
}

export async function uploadAvatar(req, res, next) {
    if (!req.file) {
        return res.status(400).json({ message: 'Image is required'});
    }

    const newAvatar = req.file.filename;

    try {
        const oldUser = await prisma.user.findUnique({
            where: { id: req.user.id },
            select: { avatar: true },
        });

        if (!oldUser) {
            await removeUploadedFile(path.join('avatars', newAvatar));
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const user = await prisma.user.update({
            where: { id: req.user.id },
            data: { avatar: newAvatar },
        });

        if (oldUser.avatar) {
            await removeUploadedFile(path.join('avatars', oldUser.avatar));
        }

        res.json({ user: publicUser(user) });
    } catch (error) {
        await removeUploadedFile(path.join('avatars', newAvatar));
        next(error);
    }
}
