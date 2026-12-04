import { Router } from 'express';
import argon2 from 'argon2';
import { db } from '../../config/database';
import { authenticate } from '../middlewares/authenticate';
import { authorizeAdmin, authorizeUserAccess } from '../middlewares/authorize';
import {
    CreateCustomerRequest,
    CustomerIdParams,
    PaginationQuery,
    UpdateCustomerRequest,
} from '../dto/customerRequest';

const router = Router();
const customerColumns = 'id, name, email, phonenumber AS "phoneNumber", gender, role';

router.post('/', authenticate, authorizeAdmin, async (req, res) => {
    const data = CreateCustomerRequest.parse(req.body);
    const passwordHash = await argon2.hash(data.password);
    const result = await db.query(
        `INSERT INTO customer (name, email, phonenumber, gender, password_hash)
         VALUES ($1, $2, $3, $4, $5) RETURNING ${customerColumns}`,
        [data.name, data.email, data.phoneNumber, data.gender, passwordHash],
    );

    res.status(201).json({ customer: result.rows[0] });
});

router.get('/', authenticate, authorizeAdmin, async (req, res) => {
    const { page, limit } = PaginationQuery.parse(req.query);
    const offset = (page - 1) * limit;
    const countResult = await db.query('SELECT COUNT(*) FROM customer');
    const total = Number(countResult.rows[0].count);
    const result = await db.query(
        `SELECT ${customerColumns} FROM customer ORDER BY id LIMIT $1 OFFSET $2`,
        [limit, offset],
    );

    res.json({
        customers: result.rows,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
    });
});

router.get('/:id', authenticate, authorizeUserAccess, async (req, res) => {
    const { id } = CustomerIdParams.parse(req.params);
    const result = await db.query(
        `SELECT ${customerColumns} FROM customer WHERE id = $1`,
        [id],
    );

    if (!result.rows[0]) {
        return res.status(404).json({ error: 'Customer not found' });
    }
    res.json({ customer: result.rows[0] });
});

router.put('/:id', authenticate, authorizeUserAccess, async (req, res) => {
    const { id } = CustomerIdParams.parse(req.params);
    const data = UpdateCustomerRequest.parse(req.body);
    const passwordHash = data.password ? await argon2.hash(data.password) : null;
    const result = await db.query(
        `UPDATE customer
         SET name = $1, email = $2, phonenumber = $3, gender = $4,
             password_hash = COALESCE($5, password_hash)
         WHERE id = $6
         RETURNING ${customerColumns}`,
        [data.name, data.email, data.phoneNumber, data.gender, passwordHash, id],
    );

    if (!result.rows[0]) {
        return res.status(404).json({ error: 'Customer not found' });
    }
    res.json({ customer: result.rows[0] });
});

router.delete('/:id', authenticate, authorizeAdmin, async (req, res) => {
    const { id } = CustomerIdParams.parse(req.params);
    const result = await db.query(
        'DELETE FROM customer WHERE id = $1 RETURNING id',
        [id],
    );

    if (!result.rows[0]) {
        return res.status(404).json({ error: 'Customer not found' });
    }

    res.json({ message: 'Customer deleted' });
});

export default router;
