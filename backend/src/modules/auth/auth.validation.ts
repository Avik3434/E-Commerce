import { z } from "zod";

export const registerSchema = z.object({
  body: z.object({
    firstName: z.string().trim().min(1).max(100),
    lastName: z.string().trim().min(1).max(100),
    email: z.string().trim().toLowerCase().pipe(z.email().max(255)),
    password: z.string().min(8).max(128),
    phone: z.string().max(30).optional(),
  }),
});