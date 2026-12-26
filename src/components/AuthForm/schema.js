import { z } from 'zod';

const name = z
    .string()
    .trim()
    .min(1, 'At least 1 character is required')
    .max(50, 'Maximum 50 characters')

const email = z
    .string()
    .trim()
    .toLowerCase()
    .min(5, 'Enter your email address')
    .max(254, 'Email cannot exceed 254 characters')
    .email('Invalid email address')

const password = z
    .string()
    .min(8, 'At least 8 characters are required')
    .max(32, 'Maximum 32 characters')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/^[^а-яА-ЯёЁ]*$/, 'Password must not contain Cyrillic characters')

const username = z
    .string()
    .trim()
    .min(3, 'At least 3 characters are required')
    .max(20, 'Maximum 20 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Use only Latin letters, digits and _')

const confirm = z
    .string()
    .min(1, 'Confirm your password')

export const loginSchema = z
    .object({
        email,
        password,
    })

export const registerSchema = z
    .object({
        name,
        username,
        email,
        password,
        confirm,
    })
    .refine((data) => data.password === data.confirm, {
        message: 'Passwords do not match',
        path: ['confirm'],
    });