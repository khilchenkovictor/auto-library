import { z } from 'zod';

const title = z
    .string()
    .trim()
    .min(3, 'Title must contain at least 3 characters')
    .max(120, 'Title cannot contain more than 120 characters');

const body = z
    .string()
    .trim()
    .min(1, 'Text is required')
    .max(2000, 'Text cannot contain more than 2000 characters');

export const createTopicSchema = z
    .object({
        title,
        body,
    });

export const createReplySchema = z
    .object({
        body,
    });