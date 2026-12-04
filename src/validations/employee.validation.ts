import { z } from "zod";

export const createEmployeeSchema = z.object({
  name: z.string().min(2, "Name must contain at least 2 characters"),

  role: z.string().min(2, "Role is required"),

  password: z.string().min(8, "Password must contain at least 8 characters"),

  email: z.string().email("Invalid email address"),

  phoneNumber: z.number().int().positive("Invalid phone number"),

  gender: z.enum(["Male", "Female"]),
});

export const updateEmployeeSchema = createEmployeeSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });
