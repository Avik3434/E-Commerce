import { env } from "../../config/env.js";
import { sendMail } from "../../shared/services/mailer.js";

export async function sendVerificationEmail(
  email: string,
  token: string,
): Promise<void> {
  const url = new URL("/verify-email", env.FRONTEND_URL);
  url.hash = new URLSearchParams({ token }).toString();

  const verificationLink = url.toString();

  await sendMail({
    to: email,
    subject: "Verify your email",
    text: `Verify your email. This link expires in 24 hours: ${verificationLink}`,
    html: `
      <p>Thanks for registering!</p>
      <p>
        <a href="${verificationLink}">Verify your email</a>
      </p>
      <p>This link expires in 24 hours.</p>
    `,
  });
};
