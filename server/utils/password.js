import bcrypt from 'bcryptjs';
import { config } from '../config.js';

export function hashPassword(password) {
    return bcrypt.hash(password, config.bcryptRounds);
};

export function comparePassword(password, hash) {
    return bcrypt.compare(password, hash);
} 

export const DUMMY_HASH = bcrypt.hashSync('dummy-password', config.bcryptRounds);