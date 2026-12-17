import type { Request, Response, NextFunction } from "express";
import { registerUser } from "./auth.service.js";
import { sendVerificationEmail } from "./auth.email.verification.js";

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