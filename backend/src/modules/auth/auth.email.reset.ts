import {
  PASSWORD_RESET_TTL_MINUTES,
  PASSWORD_RESET_COOLDOWN_SECONDS,
} from "./auth.constants.js";
import { env } from "../../config/env.js";
import { sendMail } from "../../shared/services/mailer.js";

export async function sendPasswordResetEmail(email: string, token: string): Promise<void> {
  const url = new URL("/reset-password", env.FRONTEND_URL);
  url.hash = new URLSearchParams({ token }).toString(); // fragment, as with verification

  const link = url.toString();

  await sendMail({
    to: email,
    subject: "Reset your password",
    text: `Reset your password. This link expires in ${PASSWORD_RESET_TTL_MINUTES} minutes: ${link}\n\nIf you didn't request this, you can ignore this email.`,
    html: `
      <p>We received a request to reset your password.</p>
      <p><a href="${link}">Reset your password</a></p>
      <p>This link expires in ${PASSWORD_RESET_TTL_MINUTES} minutes.</p>
      <p>If you didn't request this, you can ignore this email.</p>
    `,
  });
}