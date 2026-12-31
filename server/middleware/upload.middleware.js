import crypto from 'node:crypto';
import path from 'node:path';
import multer from 'multer';
import { config } from '../config.js';

export const ALLOWED_FILE_TYPES = {
    '.pdf': 'application/pdf',
    '.doc': 'application/msword',
    '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.zip': 'application/zip',
    '.rar': 'application/vnd.rar',
};

const AVATAR_TYPES = ['.jpg', '.jpeg', '.png'];

class UploadError extends Error {
    status = 400;
}

const storage = multer.diskStorage({
    destination: config.uploadDir,
    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();
        const originalBaseName = path.basename(
            file.originalname,
            path.extname(file.originalname),
        );
        const safeBaseName = originalBaseName
            .replace(/[^\p{L}\p{N}._-]/gu, '_')
            .slice(0, 70);

        const storedName =
            `${req.user.id}_${Date.now()}_${crypto.randomUUID()}_${safeBaseName}${extension}`;

        cb(null, storedName);
    },
});

function fileFilter(req, file, cb) {
    const extension = path.extname(file.originalname).toLowerCase();

    if (!ALLOWED_FILE_TYPES[extension]) {
        return cb(new UploadError('Unsupported file type'));
    }

    if (file.originalname.length > 255) {
        return cb(new UploadError('File name is too long'));
    }

    cb(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    defParamCharset: 'utf8',
    limits: {
        fileSize: config.maxFileSize,
        files: 1,
        fields: 5,
        fieldSize: 1024,
    },
});

const forumUpload = multer({
    storage,
    fileFilter,
    defParamCharset: 'utf8',
    limits: {
        file: 20 * 1024 * 1024,
        files: 5,
        fields: 5,
        fieldSize: 10 * 1024,
    },
});

export function uploadMaterialFile(req, res, next) {
    upload.single('file')(req, res, (error) => {
        if (!error) return next();

        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(413).json({ message: 'File is too large. Maximum size is 100 MB' });
        }

        if (error instanceof multer.MulterError || error instanceof UploadError) {
            return res.status(400).json({ message: error.message });
        }

        next(error);
    });
}

const avatarUpload = multer({
    storage: multer.diskStorage({
        destination: path.join(config.uploadDir, 'avatars'),
        filename: (req, file, cb) => {
            const extension = path.extname(file.originalname).toLowerCase();
            cb(null, `${req.user.id}_avatar_${Date.now()}${extension}`)
        },
    }),
    fileFilter: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();

        if (!AVATAR_TYPES.includes(extension)) {
            return cb(new UploadError('Only JPG and PNG images are allowed'));
        }

        cb(null, true);
    },
    limits: {
        fileSize: 5* 1024 * 1024,
        files: 1,
    },
});

export function uploadAvatarFile(req, res, next) {
    avatarUpload.single('avatar')(req, res, (error) => {
        if (!error) return next();

        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(413).json({ message: 'Image is too large. Maximum size is 5 MB' });
        }

        if (error instanceof multer.MulterError || error instanceof UploadError) {
            return res.status(400).json({ message: error.message });
        }

        next(error);
    });
}

export function uploadForumFiles(req, res, next) {
    forumUpload.array('files', 5)(req, res, (error) => {
        if (!error) return next();

        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(413).json({ message: 'File is too large. Maximum size is 20 MB' });
        }

        if (error instanceof multer.MulterError || error instanceof UploadError) {
            return res.status(400).json({ message: error.message });
        }

        next(error);
    })
}

