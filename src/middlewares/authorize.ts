import type { Request, Response, NextFunction } from 'express';
import { db } from '../../config/database';
import { CustomerIdParams } from '../dto/customerRequest';

export async function authorizeAdmin(req: Request, res: Response, next: NextFunction) {
    const result = await db.query('SELECT role FROM customer WHERE id = $1', [req.userId]);
    const customer = result.rows[0];

    if (!customer) {
        return res.status(401).json({ error: 'Please log in' });
    }
    if (customer.role !== 'ADMIN') {
        return res.status(403).json({ error: 'Access denied' });
    }

    next();
}

export async function authorizeUserAccess(req: Request, res: Response, next: NextFunction) {
    const { id } = CustomerIdParams.parse(req.params);
    const result = await db.query('SELECT role FROM customer WHERE id = $1', [req.userId]);
    const customer = result.rows[0];

    if (!customer) {
        return res.status(401).json({ error: 'Please log in' });
    }

    if (customer.role !== 'ADMIN' && id !== req.userId) {
        return res.status(403).json({ error: 'Access denied' });
    }

    next();
}
