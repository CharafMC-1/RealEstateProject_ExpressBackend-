import { z } from 'zod';

const name = z.string().trim().min(2).max(100);
const email = z.string().trim().toLowerCase().email().max(150);
const phoneNumber = z.number().int().min(1000000).max(99999999);
const gender = z.enum(['Male', 'Female']);
const password = z.string().min(8).max(64);

export const CreateCustomerRequest = z.object({
    name,
    email,
    phoneNumber,
    gender,
    password,
});

export const UpdateCustomerRequest = z.object({
    name,
    email,
    phoneNumber,
    gender,
    password: password.optional(),
});

export const LoginRequest = z.object({
    email: z.string().trim().toLowerCase().email(),
    password: z.string().min(1),
});

export const CustomerIdParams = z.object({
    id: z.coerce.number().int().positive().max(2147483647),
});

export const PaginationQuery = z.object({
    page: z.coerce.number().int().min(1).max(1000000).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
});
