import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import pg from 'pg';

export function errorHandler(error: unknown, req: Request, res: Response, next: NextFunction) {
    if (error instanceof ZodError) {
        return res.status(400).json({
            error: 'Validation failed',
            details: error.issues.map((issue) => ({
                field: issue.path.join('.'),
                message: issue.message,
            })),
        });
    }

    if (error instanceof SyntaxError && 'body' in error) {
        return res.status(400).json({ error: 'Invalid JSON in request body' });
    }

    if (error instanceof pg.DatabaseError) {
        if (error.code === '23505') {
            const field = (error.constraint ?? '').includes('email') ? 'Email' : 'Phone number';
            return res.status(409).json({ error: `${field} already exists` });
        }
        if (error.code === '23503') {
            return res.status(409).json({ error: 'This record is linked to other records' });
        }
        if (['22P02', '22003', '23502'].includes(error.code ?? '')) {
            return res.status(400).json({ error: 'Invalid value' });
        }
        console.error(error);
        return res.status(500).json({ error: 'Database error' });
    }

    console.error(error);
    return res.status(500).json({ error: 'Something went wrong' });
}
