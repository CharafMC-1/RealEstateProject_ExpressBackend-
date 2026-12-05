import { z } from "zod";

export const createPropertySchema = z.object({
  name: z.string().min(2, "Property name must contain at least 2 characters"),

  price: z.number().positive("Price must be greater than 0"),

  is_furnished: z.boolean(),

  location: z.string().min(2, "Location is required"),

  area: z.number().positive("Area must be greater than 0"),

  rooms_number: z.number().int().positive().nullable().optional(),

  floor: z.number().int().min(0, "Floor cannot be negative"),

  is_sold: z.boolean().optional(),

  is_rent: z.boolean().optional(),

  owner: z.string().nullable().optional(),
});

export const updatePropertySchema = createPropertySchema.extend({
  rooms_number: z.number().int().positive().nullable(),
  is_sold: z.boolean(),
  is_rent: z.boolean(),
  owner: z.string().nullable(),
});
