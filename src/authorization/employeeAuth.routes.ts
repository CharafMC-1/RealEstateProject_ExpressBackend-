import { Router } from 'express';
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { db } from '../../config/database.js';
import { requireLogin } from './requireLogin.js';
import { requireRole } from './authorize.js';
import { COOKIE_NAME, cookieOptions, expiresSeconds } from './session.js';

// Employees need their own login so they can get a token with their employee id.
// Mount it with: app.use('/api/auth/employee', employeeAuthRoutes)
const router = Router();
const employeeColumns = 'id, name, role, email, phonenumber AS "phoneNumber", gender';

const LoginRequest = z.object({
    email: z.string().trim().toLowerCase().email(),
    password: z.string().min(1),
});

// POST /api/auth/employee/login
router.post('/login', async (req, res) => {
    const data = LoginRequest.parse(req.body);
    const result = await db.query(
        `SELECT ${employeeColumns}, hashed_password FROM employee WHERE LOWER(email) = $1`,
        [data.email],
    );
    const employee = result.rows[0];

    if (!employee || !(await argon2.verify(employee.hashed_password, data.password))) {
        return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ employeeId: employee.id }, process.env.JWT_SECRET!, {
        expiresIn: expiresSeconds,
        algorithm: 'HS256',
    });

    res.cookie(COOKIE_NAME, token, { ...cookieOptions, maxAge: expiresSeconds * 1000 });

    delete employee.hashed_password; // the password hash is never returned
    res.json({ employee });
});

// GET /api/auth/employee/me
router.get('/me', requireLogin, requireRole('employee'), async (req, res) => {
    const result = await db.query(
        `SELECT ${employeeColumns} FROM employee WHERE id = $1`,
        [req.user!.id],
    );

    if (!result.rows[0]) {
        return res.status(401).json({ error: 'Please log in' });
    }
    res.json({ employee: result.rows[0] });
});

export default router;
