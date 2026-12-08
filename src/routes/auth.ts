import { Router } from 'express';
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import { db } from '../../config/database';
import { CreateCustomerRequest, LoginRequest } from '../dto/customerRequest';
import { authenticate } from '../middlewares/authenticate';

const router = Router();
const customerColumns = 'id, name, email, phonenumber AS "phoneNumber", gender';
const expiresMinutes = Number(process.env.JWT_EXPIRES_MINUTES) || 10;
const expiresSeconds = Math.round(expiresMinutes * 60);
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
};

router.post('/register', async (req, res) => {
    const data = CreateCustomerRequest.parse(req.body);
    const passwordHash = await argon2.hash(data.password);
    const result = await db.query(
        `INSERT INTO customer (name, email, phonenumber, gender, password_hash)
         VALUES ($1, $2, $3, $4, $5) RETURNING ${customerColumns}`,
        [data.name, data.email, data.phoneNumber, data.gender, passwordHash],
    );

    res.status(201).json({ customer: result.rows[0] });
});

router.post('/login', async (req, res) => {
    const data = LoginRequest.parse(req.body);
    const result = await db.query(
        `SELECT ${customerColumns}, password_hash FROM customer WHERE email = $1`,
        [data.email],
    );
    const customer = result.rows[0];

    if (!customer?.password_hash || !(await argon2.verify(customer.password_hash, data.password))) {
        return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ userId: customer.id }, process.env.JWT_SECRET!, {
        expiresIn: expiresSeconds,
        algorithm: 'HS256',
    });

    res.cookie('session', token, {
        ...cookieOptions,
        maxAge: expiresSeconds * 1000,
    });

    delete customer.password_hash;
    res.json({ customer });
});

router.post('/logout', (req, res) => {
    res.clearCookie('session', cookieOptions);
    res.json({ message: 'Logged out successfully' });
});

router.get('/me', authenticate, async (req, res) => {
    const result = await db.query(
        `SELECT ${customerColumns} FROM customer WHERE id = $1`,
        [req.userId],
    );

    if (!result.rows[0]) {
        return res.status(401).json({ error: 'Please log in' });
    }
    res.json({ customer: result.rows[0] });
});

export default router;
