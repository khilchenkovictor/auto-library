import path from 'node:path';
import { config } from '../config.js';
import { ALLOWED_FILE_TYPES } from '../middleware/upload.middleware.js';
import { removeUploadedFile } from '../utils/files.js';
import { prisma } from '../database/db.js';
import { z } from 'zod';
import {
    createTopicSchema,
    createReplySchema,
} from '../validation/forum.schema.js';

export async function getTopics(req, res, next) {
    try {
        const topics = await prisma.forumTopic.findMany({
            orderBy: { createdAt: 'desc' },
            take: 50,
            select: {
                id: true,
                title: true,
                createdAt: true,
                author: {
                    select: {
                        id: true,
                        username: true,
                    },
                },
                _count: {
                    select: { replies: true },
                },
            },
        });

        res.json({ topics });

    } catch (error) {
        next(error);
    }
}

export async function getTopic(req, res, next) {
    try {
        const topic = await prisma.forumTopic.findUnique({
            where: { id: req.params.topicId },
            select: {
                id: true,
                title: true,
                body: true,
                createdAt: true,
                attachments: {
                    select: {
                        id: true,
                        fileName: true,
                    },
                },
                author: {
                    select: {
                        id: true,
                        username: true,
                    },
                },
                replies: {
                    orderBy: { createdAt: 'asc' },
                    select: {
                        id: true,
                        body: true,
                        createdAt: true,
                        author: {
                            select: {
                                id: true,
                                username: true,
                            },
                        },
                    },
                },
            },
        });

        if (!topic) {
            return res.status(404).json({ message: 'Topic not found' });
        }

        res.json({ topic });

    } catch (error) {
        next(error);
    }
}

export async function createTopic(req, res, next) {
    const files = req.files ?? [];

    try {
        const parsed = createTopicSchema.safeParse(req.body);

        if (!parsed.success) {
            await removeFiles(files);
            return res.status(400).json({
                message: 'Invalid data',
                errors: z.flattenError(parsed.error).fieldErrors,
            });
        }

        const topic = await prisma.forumTopic.create({
            data: {
                title: parsed.data.title,
                body: parsed.data.body,
                authorId: req.user.id,
                attachments: {
                    create: files.map((file) => ({
                        fileName: file.originalname,
                        storedName: file.filename,
                        mimeType: ALLOWED_FILE_TYPES[path.extname(file.filename)],
                        size: file.size,
                    })),
                },
            },
            select: { id: true },
        });

        res.status(201).json({ topic });

    } catch (error) {
        await removeFiles(files);
        next(error);
    }
}

export async function createReply(req, res, next) {
    try {
        const parsed = createReplySchema.safeParse(req.body);

        if (!parsed.success) {
            return res.status(400).json({
                message: 'Invalid data',
                errors: z.flattenError(parsed.error).fieldErrors,
            });
        }

        const topic = await prisma.forumTopic.findUnique({
            where: { id: req.params.topicId },
            select: { id: true },
        });

        if (!topic) {
            return res.status(404).json({ message: 'Topic not found' });
        }

        const reply = await prisma.forumReply.create({
            data: {
                body: parsed.data.body,
                topicId: topic.id,
                authorId: req.user.id,
            },
            select: {
                id: true,
                body: true,
                createdAt: true,
                author: {
                    select: {
                        id: true,
                        username: true,
                    },
                },
            },
        });

        res.status(201).json({ reply });
    } catch (error) {
        next(error);
    }
}

export async function downloadAttachment(req, res, next) {
    try {
        const attachment = await prisma.forumAttachment.findUnique({
            where: { id: req.params.attachmentId },
            select: { fileName: true, storedName: true },
        });

        if (!attachment) {
            return res.status(404).json({ message: 'Attachment not found' });
        }

        res.download(attachment.storedName, attachment.fileName, { root: config.uploadDir }, (error) => {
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

async function removeFiles(files) {
    await Promise.all(files.map((file) => removeUploadedFile(file.filename)));
}