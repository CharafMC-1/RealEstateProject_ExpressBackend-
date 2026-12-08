import type { Request, Response, NextFunction } from 'express';
import { CustomerIdParams } from '../dto/customerRequest';

// A logged-in customer can only read or update their own record.
export function authorizeOwner(req: Request, res: Response, next: NextFunction) {
    const { id } = CustomerIdParams.parse(req.params);

    if (id !== req.userId) {
        return res.status(403).json({ error: 'Access denied' });
    }

    next();
}
