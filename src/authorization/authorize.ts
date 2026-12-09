import type { Request, Response, NextFunction } from 'express';
import { rules, selfRole, type Resource, type Action } from './rules.js';
import type { Role } from './types.js';

// Step 2 of protecting a route: "are you allowed to do this?"
// Use it after requireLogin:  router.get('/', requireLogin, authorize('customers', 'list'), handler)
export function authorize(resource: Resource, action: Action) {
    const allowed = rules[resource][action];

    return (req: Request, res: Response, next: NextFunction) => {
        const user = req.user;
        if (!user) {
            return res.status(401).json({ error: 'Please log in' });
        }

        // 1. Is the user's role allowed to do this action?
        if (allowed.includes(user.role)) {
            return next();
        }

        // 2. Is it a 'self' action on the user's own record?
        const isOwnRecord = user.role === selfRole[resource] && user.id === Number(req.params.id);
        if (allowed.includes('self') && isOwnRecord) {
            return next();
        }

        return res.status(403).json({ error: 'Access denied' });
    };
}

// Simple version for routes that are not a CRUD action: requireRole('employee')
export function requireRole(...roles: Role[]) {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            return res.status(401).json({ error: 'Please log in' });
        }
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Access denied' });
        }
        next();
    };
}
