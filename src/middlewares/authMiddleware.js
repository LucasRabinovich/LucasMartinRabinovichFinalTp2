import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
    let response = null;
    let tokenValid = false;

    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.split(' ')[1];
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;
            tokenValid = true;
        } catch (error) {
            tokenValid = false;
        }
    }

    if (tokenValid) {
        next();
    } else {
        response = res.status(401).json({
            statusCode: 401,
            error: "No autorizado"
        });
    }

    return response;
};