import { verifyAccessToken } from '../utils/tokens.js';

export function requireAuth(req, res, next) {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json({ message: 'Unauthorized' });

    try {
        const payload = verifyAccessToken(token);
        req.user = { id: payload.sub, role: payload.role };
        next();
    } catch {
        res.status(401).json({ message: 'Unauthorized' });
    }
}

export function requireRole(role) {
    return (req, res, next) => {
        if (req.user?.role !== role) {
            return res.status(403).json({ message: 'Access denied' });
        }
        next();
    };
}
