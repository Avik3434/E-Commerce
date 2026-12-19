import nodemailer from "nodemailer";
import { env } from "../../config/env.js";

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: env.SMTP_SECURE,
  ...(env.SMTP_USER && env.SMTP_PASS ? {
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS
    },
  } : {})
});
interface MailInput {
  to: string;
  subject: string;
  text: string;
  html: string;
}

export async function sendMail(input: MailInput) {
  return transporter.sendMail({
    from: env.MAIL_FROM,
    ...input,
  });
}