import { z } from 'zod';

export const CreateContractRequest = z.object({
    customer_id: z.number().int().positive(),
    property_id: z.number().int().positive(),
    type: z.string().trim().min(1),
    expiry_Date: z.string().date(),
    totalPrice: z.number().positive(),
    first_installement: z.number().nonnegative(),
    status: z.string().trim().min(1)

}).refine(
    data => data.first_installement <= data.totalPrice,
    {
        message: 'First installment cannot exceed total price',
        path: ['first_installement']
    }
);

export type CreateContractData = z.infer<typeof CreateContractRequest>;

// Charaf Note: refine() — Implements a custom validation rule involving multiple fields.