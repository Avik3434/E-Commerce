import { z } from "zod";

const envSchema = z
  .object({
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
    JWT_SECRET: z.string().min(32),
    PORT: z.coerce.number().int().positive().default(5000),

    DATABASE_URL: z.string().min(1),
    FRONTEND_URL: z.url(),

    SMTP_HOST: z.string().min(1),
    SMTP_PORT: z.coerce.number().int().positive(),

    SMTP_SECURE: z
      .enum(["true", "false"])
      .transform((value) => value === "true"),

    SMTP_USER: z.string().optional(),
    SMTP_PASS: z.string().optional(),

    MAIL_FROM: z.string().min(1),

    REDIS_URL: z.url().startsWith("redis://").or(z.url().startsWith("rediss://")),
  })
  .superRefine((data, ctx) => {
    const hasUser = Boolean(data.SMTP_USER?.trim());
    const hasPass = Boolean(data.SMTP_PASS?.trim());

    if (hasUser !== hasPass) {
      ctx.addIssue({
        code: "custom",
        message: "SMTP_USER and SMTP_PASS must be set together",
        path: [hasUser ? "SMTP_PASS" : "SMTP_USER"],
      });
    }

    if (data.NODE_ENV === "production") {
      if (!hasUser || !hasPass) {
        ctx.addIssue({
          code: "custom",
          message: "SMTP_USER and SMTP_PASS are required in production",
          path: ["SMTP_USER"],
        });
      }

      if (!data.FRONTEND_URL.startsWith("https://")) {
        ctx.addIssue({
          code: "custom",
          message: "FRONTEND_URL must use https in production",
          path: ["FRONTEND_URL"],
        });
      }
    }
  })

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("Invalid environment variables:");
  console.error(z.treeifyError(parsedEnv.error));

  process.exit(1);
}

export const env = parsedEnv.data;
