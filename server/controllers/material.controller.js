import path from 'node:path';
import { z } from 'zod';
import { prisma } from '../database/db.js';
import { config } from '../config.js';
import { ALLOWED_FILE_TYPES } from '../middleware/upload.middleware.js';
import { removeUploadedFile } from '../utils/files.js';
import {
    materialIdSchema,
    materialsQuerySchema,
    uploadMaterialSchema,
} from '../validation/material.schema.js';

const materialSelect = {
    id: true,
    title: true,
    fileName: true,
    mimeType: true,
    size: true,
    createdAt: true,
    authorId: true,
    author: {
        select: {
            id: true,
            username: true
        },
    },
};

export async function getMaterialCounts(req, res, next) {
    try {
        const rows = await prisma.material.groupBy({
            by: ['sectionId'],
            _count: { id: true },
        });

        const counts = Object.fromEntries(
            rows.map((row) => [row.sectionId, row._count.id])
        );

        res.json({ counts });
    } catch (error) {
        next(error);
    }
}

export async function getMaterials(req, res, next) {
    try {
        const parsed = materialsQuerySchema.safeParse(req.query);

        if (!parsed.success) {
            return res.status(400).json({
                message: 'Invalid data',
                errors: z.flattenError(parsed.error).fieldErrors,
            });
        }

        const materials = await prisma.material.findMany({
            where: { sectionId: parsed.data.sectionId },
            orderBy: { createdAt: 'desc'},
            take: 100,
            select: materialSelect,
        });

        res.json({ materials });

    } catch (error) {
        next(error);
    }
}

export async function uploadMaterial(req, res, next) {
    if (!req.file) {
        return res.status(400).json({ message: 'File is required' });
    }

    const { filename: storedName, originalname, size } = req.file;

    try {
        const parsed = uploadMaterialSchema.safeParse(req.body);

        if (!parsed.success) {
            await removeUploadedFile(storedName);
            return res.status(400).json({
                message: 'Invalid data',
                errors: z.flattenError(parsed.error).fieldErrors,
            });
        }

        const section = await prisma.section.findUnique({
            where: { id: parsed.data.sectionId },
            select: { id: true },
        });

        if (!section) {
            await removeUploadedFile(storedName);
            return res.status(404).json({ message: 'Section not found' });
        }

        const material = await prisma.material.create({
            data: {
                title: originalname,
                fileName: originalname,
                storedName,
                mimeType: ALLOWED_FILE_TYPES[path.extname(storedName)],
                size,
                sectionId: section.id,
                authorId: req.user.id,
            },
            select: materialSelect,
        });

        res.status(201).json({ material });

    } catch (error) {
        await removeUploadedFile(storedName);
        next(error);
    }
}

export async function downloadMaterial(req, res, next) {
    try {
        const id = materialIdSchema.safeParse(req.params.materialId);

        if (!id.success) {
            return res.status(404).json({ message: 'Material not found' });
        }

        const material = await prisma.material.findUnique({
            where: { id: id.data },
            select: { fileName: true, storedName: true },
        });

        if (!material) {
            return res.status(404).json({ message: 'Material not found' });
        }

        res.download(material.storedName, material.fileName, { root: config.uploadDir }, (error) => {
            if (!error || res.headersSent) return;

            if (error.status === 404) {
                return res.status(404).json({ message: 'File not found' });
            }

            next(error);
        });

    } catch (error) {
        next(error);
    }
}

export async function deleteMaterial(req, res, next) {
    try {
        const id = materialIdSchema.safeParse(req.params.materialId);

        if (!id.success) {
            return res.status(404).json({ message: 'Material Not found'});
        }

        const material = await prisma.material.findUnique({
            where: { id: id.data },
            select: { authorId: true, storedName: true},
        });

        if (!material) {
            return res.status(404).json({ message: 'Material not found' });
        }

        if (material.authorId !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Access denied' });
        }

        await prisma.material.delete({ where: { id: id.data } });
        await removeUploadedFile(material.storedName);

        res.status(204).end();

    } catch (error) {
        next(error);
    }
}