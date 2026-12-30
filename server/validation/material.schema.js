import { z } from 'zod';

const sectionId = z
    .string()
    .trim()
    .min(1, 'Section is required')
    .max(50, 'Section is invalid');

export const uploadMaterialSchema = z
    .object({
        sectionId,
    });

export const materialsQuerySchema = z
    .object({
        sectionId,
    });

export const materialIdSchema = z.uuid();