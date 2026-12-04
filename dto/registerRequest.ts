import { z } from 'zod';

export const RegisterRequest = z.object({
    name: z.string().min(2).max(100),
    email: z.string().email(),
    password: z.string().min(8).max(128),
    phoneNumber: z.number().int().positive().max(2147483647),
    gender: z.string().min(1)
});

export type RegisterData = z.infer<typeof RegisterRequest>;