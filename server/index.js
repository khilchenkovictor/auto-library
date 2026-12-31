import path from 'node:path';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { config } from './config.js';
import authRoutes from './routes/auth.routes.js';
import forumRoutes from './routes/forum.routes.js';
import { errorHandler } from './middleware/error.middleware.js';
import materialRoutes from './routes/material.routes.js';

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(helmet());
app.use(cors({ 
    origin: config.clientUrl,
    credentials: true
}));
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

app.use('/api/avatars', express.static(path.join(config.uploadDir, 'avatars')));

app.use('/api/auth', authRoutes);
app.use('/api/forum', forumRoutes);
app.use('/api/materials', materialRoutes);

app.use((req, res) => res.status(404).json({ 
    message: 'Not found'
}));
app.use(errorHandler);

app.listen(config.port, () => {
    console.log(`Server started on port ${config.port}`);
});