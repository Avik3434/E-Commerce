import { z } from "zod";

export const verifyEmailSchema = z.object({
  body: z.object({
    token: z.string().regex(/^[0-9a-f]{64}$/, "Invalid token"),
  }),
});

export const resendVerificationSchema = z.object({
  body: z.object({
    email: z.string().trim().toLowerCase().pipe(z.email().max(255)),
  }),
});

export type ResendVerificationBody = z.infer<
  typeof resendVerificationSchema
>["body"];

export const registerSchema = z.object({
  body: z.object({
    firstName: z.string().trim().min(1).max(100),
    lastName: z.string().trim().min(1).max(100),
    email: z.string().trim().toLowerCase().pipe(z.email().max(255)),
    password: z.string().min(8).max(128),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9\s\-()]{7,20}$/, "Invalid phone number")
      .optional()
      .or(z.literal("").transform(() => undefined)),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().trim().toLowerCase().pipe(z.email().max(255)),
    password: z.string().min(1).max(128), // no min(8) here, only on register
  }),
});

export type LoginBody = z.infer<typeof loginSchema>["body"];

export const forgotPasswordSchema = z.object({
  body: z.object({
    email: z.string().trim().toLowerCase().pipe(z.email().max(255)),
  }),
});

export const resetPasswordSchema = z.object({
  body: z.object({
    token: z.string().regex(/^[0-9a-f]{64}$/, "Invalid token"),
    password: z.string().min(8).max(128), // same rules as register
    captchaId: z.uuid(),
    captchaAnswer: z
      .string()
      .trim()
      .min(1, "CAPTCHA is required")
      .max(10, "Invalid CAPTCHA"),
  }),
});

export type ForgotPasswordBody = z.infer<typeof forgotPasswordSchema>["body"];
export type ResetPasswordBody = z.infer<typeof resetPasswordSchema>["body"];

export const changePasswordSchema = z.object({
  body: z
    .object({
      currentPassword: z.string().min(1).max(128),
      newPassword: z.string().min(8).max(128),
    })
    .refine((d) => d.currentPassword !== d.newPassword, {
      message: "New password must be different from the current one",
      path: ["newPassword"],
    }),
});

export type ChangePasswordBody = z.infer<typeof changePasswordSchema>["body"];