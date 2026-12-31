import { Router } from 'express';
import {
    getTopics,
    getTopic,
    createTopic,
    createReply,
    downloadAttachment,
} from '../controllers/forum.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { forumLimiter } from '../middleware/rateLimit.middleware.js';
import { uploadForumFiles } from '../middleware/upload.middleware.js';

const router = Router();

router.get('/', getTopics);
router.get('/attachments/:attachmentId', downloadAttachment);
router.get('/:topicId', getTopic);

router.post('/', requireAuth, forumLimiter, uploadForumFiles, createTopic);
router.post('/:topicId/replies', requireAuth, forumLimiter, createReply);


export default router;