import type { Request, Response, NextFunction } from "express";
import { registerUser, verifyEmail, createResendVerificationToken } from "./auth.service.js";
import { sendVerificationEmail } from "./auth.email.verification.js";
import type { ResendVerificationBody } from "./auth.validation.js";

export async function registerController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const result = await registerUser(req.body);

    let emailSent = true;

    try {
      await sendVerificationEmail(
        result.user.email,
        result.verificationToken
      );
    } catch (emailError) {
      emailSent = false;
      console.error("Verification email failed:", emailError);
    }

    res.status(201).json({
      success: true,
      message: emailSent
        ? "Registration successful. Please verify your email."
        : "Account created, but verification email could not be sent. Please try again later.",
      data: {
        user: result.user,
        emailSent,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function verifyEmailController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    await verifyEmail(req.body.token);

    res.status(200).json({
      success: true,
      message: "Email verified successfully. You can now log in.",
    });
  } catch (error) {
    next(error);
  }
}

export async function resendVerificationController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { email } = req.body as ResendVerificationBody;

    const result = await createResendVerificationToken(email);

    if (result) {
      // not awaited on purpose: keeps response time the same for every email
      sendVerificationEmail(result.email, result.token).catch((err) =>
        console.error("Resend verification email failed:", err.message)
      );
    }

    res.status(200).json({
      success: true,
      message:
        "If an account with that email exists and isn't verified yet, a new verification link has been sent.",
    });
  } catch (error) {
    next(error);
  }
}