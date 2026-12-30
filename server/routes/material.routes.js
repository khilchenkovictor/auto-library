import { Router } from 'express';
import {
    getMaterials,
    uploadMaterial,
    getMaterialCounts,
    downloadMaterial,
    deleteMaterial,
} from '../controllers/material.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { uploadLimiter } from '../middleware/rateLimit.middleware.js';
import { uploadMaterialFile } from '../middleware/upload.middleware.js';

const router = Router();

router.get('/', getMaterials);
router.get('/counts', getMaterialCounts);
router.get('/:materialId/download', requireAuth, downloadMaterial)

router.post('/', requireAuth, uploadLimiter, uploadMaterialFile, uploadMaterial);
router.delete('/:materialId', requireAuth, deleteMaterial);

export default router;