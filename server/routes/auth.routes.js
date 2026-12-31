import { Router } from 'express';
import { 
    register, 
    login, 
    refresh, 
    logout, 
    profile,
    uploadAvatar,
    updateProfile
} from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { authLimiter, uploadLimiter } from '../middleware/rateLimit.middleware.js';
import { uploadAvatarFile } from '../middleware/upload.middleware.js';


const router = Router();

router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);
router.post('/refresh', refresh);
router.post('/logout', logout);
router.get('/profile', requireAuth, profile);
router.patch('/profile', requireAuth, updateProfile);
router.patch('/avatar', requireAuth, uploadLimiter, uploadAvatarFile, uploadAvatar);

export default router;