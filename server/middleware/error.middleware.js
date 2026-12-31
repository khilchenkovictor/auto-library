export function errorHandler(error, req, res, _next) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
}