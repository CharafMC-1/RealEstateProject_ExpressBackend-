import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import { db } from '../../config/database.ts';
import type { LoginData } from '../../dto/loginRequest.ts';



export async function loginEmployee(data: LoginData) {

    const result = await db.query(
        'SELECT * FROM employee WHERE email = $1',
        [data.email]
    );

    const employee = result.rows[0];

    if (!employee) {
        return null;
    }

    const isValid = await argon2.verify(
        employee.hashed_password,
        data.password
    );

    if (!isValid) {
        return null;
    }

    const token = jwt.sign(
        { userId: employee.id },
        process.env.JWT_SECRET!,
        {
            expiresIn: '15m',
            algorithm: 'HS256'
        }
    );

    return {
        token,
        user: {
            id: employee.id,
            name: employee.name,
            email: employee.email,
            role: employee.role
        }
    };
}

export async function getCurrentEmployee(userId: number) {

    const result = await db.query(
        'SELECT id, name, email, role FROM employee WHERE id = $1',
        [userId]
    );

    return result.rows[0];
}