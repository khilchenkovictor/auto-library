import { config } from '../config.js';

const base = {
    httpOnly: true,
    secure: config.isProd,
    sameSite: 'lax',
};

export function setAuthCookies(res, { accessToken, 
    refreshToken }) {
        res.cookie('accessToken', accessToken, {
            ...base,
            maxAge: config.accessTtlMs,
            path: '/',
        });
        res.cookie('refreshToken', refreshToken, {
            ...base,
            maxAge: config.refreshTtlMs,
            path: '/api/auth',
        });
}

export function clearAuthCookies(res) {
    res.clearCookie('accessToken', { ...base, path: '/' });
    res.clearCookie('refreshToken', { ...base, path: '/api/auth' });
}