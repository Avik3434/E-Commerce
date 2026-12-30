import type { CookieOptions,Request, Response, NextFunction } from "express";
import { registerUser, verifyEmail, createResendVerificationToken } from "./auth.service.js";
import { sendVerificationEmail } from "./auth.email.verification.js";
import type { ResendVerificationBody } from "./auth.validation.js";
import { env } from "../../config/env.js";
import { loginUser, getCurrentUser } from "./login.service.js";
import { signAccessToken } from "../../shared/utils/access-token.js";
import type { LoginBody } from "./auth.validation.js";
import { REFRESH_TOKEN_TTL_DAYS } from "./auth.constants.js";
import { revokeSessionByRefreshToken, revokeAllSessions } from "./session.service.js";
import { AppError } from "../../shared/errors/app-error.js";
import { rotateRefreshToken } from "./session.service.js";
import { createPasswordResetToken, resetPassword, changePassword } from "./password.service.js";
import { sendPasswordResetEmail } from "./auth.email.reset.js";
import type { ForgotPasswordBody, ResetPasswordBody, ChangePasswordBody, changePasswordSchema } from "./auth.validation.js";
import { verifyCaptcha } from "../../shared/services/captcha.service.js";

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

export const REFRESH_COOKIE = "refresh_token";

const refreshCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: "lax",
  path: "/api/auth"
}

export function setRefreshCookie(res: Response, token: string) {
  res.cookie(REFRESH_COOKIE, token, {
    ...refreshCookieOptions,
    maxAge: REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000,
  });
} 

export function clearRefreshCookie(res: Response) {
  res.clearCookie(REFRESH_COOKIE, refreshCookieOptions);
}

export async function loginController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { email, password } = req.body as LoginBody;

    const result = await loginUser(
      { email, password },
      { userAgent: req.get("user-agent"), ip: req.ip }
    );

    const accessToken = await signAccessToken(result.user.id, result.sessionId);

    setRefreshCookie(res, result.refreshToken);
    res.set("Cache-Control", "no-store");
    res.status(200).json({
      success: true,
      data: { accessToken, user: result.user },
    });
  } catch (error) {
    next(error);
  }
}

export async function meController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = await getCurrentUser(req.auth!.userId);
    res.status(200).json({ success: true, data: { user } });
  } catch (error) {
    next(error);
  }
}



const TOKEN_REGEX = /^[0-9a-f]{64}$/;

export async function logoutController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    console.log("cookies:", req.cookies, "| header:", req.headers.cookie);
    const token = req.cookies?.[REFRESH_COOKIE];

    if (typeof token === "string" && TOKEN_REGEX.test(token)) {
      await revokeSessionByRefreshToken(token);
    }

    clearRefreshCookie(res);
    res.status(200).json({ success: true, message: "Logged out" });
  } catch (error) {
    next(error);
  }
}

export async function logoutAllController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    await revokeAllSessions(req.auth!.userId);

    clearRefreshCookie(res);
    res.status(200).json({ success: true, message: "Logged out of all devices" });
  } catch (error) {
    next(error);
  }
}



export async function refreshController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const token = req.cookies?.[REFRESH_COOKIE];

    if (typeof token !== "string" || !TOKEN_REGEX.test(token)) {
      clearRefreshCookie(res);
      throw new AppError("Authentication required", 401);
    }

    let rotated;
    try {
      rotated = await rotateRefreshToken(token);
    } catch (error) {
      if (error instanceof AppError) clearRefreshCookie(res);
      throw error;
    }

    const accessToken = await signAccessToken(rotated.userId, rotated.sessionId);

    setRefreshCookie(res, rotated.refreshToken);
    res.set("Cache-Control", "no-store");
    res.status(200).json({ success: true, data: { accessToken } });
  } catch (error) {
    next(error);
  }
}

export async function forgotPasswordController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { email } = req.body as ForgotPasswordBody;

    const result = await createPasswordResetToken(email);

    if (result) {
      // not awaited on purpose: response time must not reveal whether the email exists
      sendPasswordResetEmail(result.email, result.token).catch((err) =>
        console.error("Password reset email failed:", err.message)
      );
    }

    res.status(200).json({
      success: true,
      message:
        "If an account with that email exists, a password reset link has been sent.",
    });
  } catch (error) {
    next(error);
  }
}

export async function resetPasswordController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { token, password , captchaId, captchaAnswer} = req.body as ResetPasswordBody;

    const isCaptchaValid = await verifyCaptcha({captchaId: captchaId, userAnswer: captchaAnswer})
    
    if (!isCaptchaValid) {
      throw new AppError("Invalid or expired CAPTCHA", 400);
    }
    
    await resetPassword(token, password);

    clearRefreshCookie(res); // this browser's own session is dead too
    res.status(200).json({
      success: true,
      message: "Password updated. Please log in with your new password.",
    });
  } catch (error) {
    next(error);
  }
}

export async function changePasswordController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { currentPassword, newPassword } = req.body as ChangePasswordBody;

    await changePassword(
      req.auth!.userId,
      req.auth!.sessionId,
      currentPassword,
      newPassword
    );

    res.status(200).json({ success: true, message: "Password updated" });
  } catch (error) {
    next(error);
  }
}