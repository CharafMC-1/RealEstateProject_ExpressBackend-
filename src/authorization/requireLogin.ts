import jwt, { type JwtPayload } from 'jsonwebtoken';
import type { Request, Response, NextFunction } from 'express';
import { COOKIE_NAME } from './session.js';
import type { AuthUser } from './types.js';

// Step 1 of protecting a route: "who are you?"
// Reads the token from the HttpOnly cookie and sets req.user = { id, role }.
export function requireLogin(req: Request, res: Response, next: NextFunction) {
    const token = req.cookies?.[COOKIE_NAME];
    if (!token) {
        return res.status(401).json({ error: 'Please log in' });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET!, { algorithms: ['HS256'] });
        const user = getUserFromPayload(payload);
        if (!user) {
            return res.status(401).json({ error: 'Invalid token. Please log in again' });
        }

        req.user = user;
        next();
    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            return res.status(401).json({ error: 'Session expired. Please log in again' });
        }
        return res.status(401).json({ error: 'Invalid token. Please log in again' });
    }
}

// The role is decided by which id the token contains (the token is signed, so it cannot be changed):
//   { userId: 5 }     -> customer 5  (what the customer login already creates)
//   { employeeId: 2 } -> employee 2  (what the employee login creates)
function getUserFromPayload(payload: string | JwtPayload): AuthUser | null {
    if (typeof payload === 'string') return null;
    if (typeof payload.employeeId === 'number') return { id: payload.employeeId, role: 'employee' };
    if (typeof payload.userId === 'number') return { id: payload.userId, role: 'customer' };
    return null;
}
