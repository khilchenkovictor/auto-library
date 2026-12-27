import { Router } from 'express';
import {
    getTopics,
    getTopic,
    createTopic,
    createReply,
} from '../controllers/forum.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { forumLimiter } from '../middleware/rateLimit.middleware.js';

const router = Router();

router.get('/', getTopics);
router.get('/:topicId', getTopic);

router.post('/', requireAuth, forumLimiter, createTopic);
router.post('/:topicId/replies', requireAuth, forumLimiter, createReply);

export default router;