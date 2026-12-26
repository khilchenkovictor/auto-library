import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { config } from '../config.js';

export function signAccessToken(user) {
    return jwt.sign(
        { sub: user.id, role: user.role },
        config.jwtAccessSecret,
        { expiresIn: Math.floor(config.accessTtlMs / 1000) },
    );
}

export function verifyAccessToken(token) {
    return jwt.verify(token, config.jwtAccessSecret);
}

export function generateRefreshToken() {
    return crypto.randomBytes(48).toString('hex');
}

export function hashToken(token) {
    return crypto.createHash('sha256').update(token).digest('hex');
}