import { z } from 'zod';

export const UpdateContractRequest = z.object({
    property_id: z.number().int().positive(),
    type: z.string().trim().min(1),
    expiry_Date: z.string().date(),
    totalPrice: z.number().positive(),
    first_installement: z.number().nonnegative()
}).refine(
    data => data.first_installement <= data.totalPrice,
    {
        message: 'First installment cannot exceed total price',
        path: ['first_installement']
    }
);

export type UpdateContractData = z.infer<typeof UpdateContractRequest>;