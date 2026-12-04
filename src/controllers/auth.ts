import type { Request, Response, NextFunction } from 'express';

import { RegisterRequest } from '../../dto/registerRequest.ts';
import { LoginRequest } from '../../dto/loginRequest.ts';

import {
    registerEmployee,
    loginEmployee,
    getCurrentEmployee
} from '../services/auth.ts';
import path from 'node:path';

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 15 * 60 * 1000,

};

export async function register(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const data = RegisterRequest.parse(req.body);

        const employee = await registerEmployee(data);

        res.status(201).json({
            message: 'Account created successfully',
            user: employee
        });

    } catch (error) {
        next(error);
    }
}

export async function login(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const data = LoginRequest.parse(req.body);

        const result = await loginEmployee(data);

        if (!result) {
            res.status(401).json({
                error: 'Invalid email or password, it is from here rising'
            });
            return;
        }

        res.cookie('session', result.token, {...cookieOptions});

        res.status(200).json({
            user: result.user
        });

    } catch (error) {
        next(error);
    }
}

export async function me(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const employee = await getCurrentEmployee(req.userId!);

        if (!employee) {
            res.status(404).json({
                error: 'Employee not found'
            });
            return;
        }

        res.status(200).json({ user: employee });

    } catch (error) {
        next(error);
    }
}

export function logout(req: Request, res: Response) {

    res.clearCookie('session', cookieOptions);

    res.status(200).json({
        message: 'Logged out successfully'
    });
}