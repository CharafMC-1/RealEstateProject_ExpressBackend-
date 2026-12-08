import jwt from 'jsonwebtoken';
import type { Request, Response, NextFunction } from 'express';

declare global {
    namespace Express {
        interface Request {
            userId?: number;
        }
    }
}

export function authenticate(req: Request, res: Response, next: NextFunction) {
    const token = req.cookies?.session;
    if (!token) {
        return res.status(401).json({ error: 'Please log in' });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET!, { algorithms: ['HS256'] });
        if (typeof payload === 'string' || typeof payload.userId !== 'number') {
            return res.status(401).json({ error: 'Invalid token. Please log in again' });
        }

        req.userId = payload.userId;
        next();
    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            return res.status(401).json({ error: 'Session expired. Please log in again' });
        }
        return res.status(401).json({ error: 'Invalid token. Please log in again' });
    }
}
