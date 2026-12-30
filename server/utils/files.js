import { unlink } from 'node:fs/promises';
import path from 'node:path';
import { config } from '../config.js';

export async function removeUploadedFile(storedName) {
    try {
        await unlink(path.join(config.uploadDir, storedName));
    } catch (error) {
        if (error.code !== 'ENOENT') throw error;
    }
}
