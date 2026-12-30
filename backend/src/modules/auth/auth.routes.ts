import { Router } from "express";
import {
  registerController,
  verifyEmailController,
  meController,
  logoutAllController,
  logoutController,
  refreshController
} from "./auth.controller.js";
import {
  registerSchema,
  verifyEmailSchema,
} from "./auth.validation.js";
import { validate } from "../../middleware/validate.middleware.js";
import {
  resendLimiter,
  verifyEmailLimiter,
  registerLimiter,
  loginLimiter,
  refreshLimiter,
  forgotPasswordLimiter,
  resetPasswordLimiter,
  changePasswordLimiter,

} from "../../middleware/rate-limit.middleware.js";
import {
  resendVerificationSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema
} from "./auth.validation.js";
import {
  resendVerificationController,
  loginController,
  resetPasswordController,
  forgotPasswordController,
  changePasswordController
} from "./auth.controller.js";
import { requireAuth } from "../../middleware/require.auth.middleware.js";
import { generateCaptchaController } from "./captcha.controller.js";

const router = Router();

router.post(
  "/register",
  registerLimiter,
  validate(registerSchema),
  registerController
);

router.post(
  "/verify-email",
  verifyEmailLimiter,
  validate(verifyEmailSchema),
  verifyEmailController
);

router.post(
  "/resend-verification",
  resendLimiter,
  validate(resendVerificationSchema),
  resendVerificationController
);

// auth.routes.ts
router.post(
  "/login",
  loginLimiter,
  validate(loginSchema),
  loginController
);

router.get(
  "/me",
  requireAuth,
  meController
);

router.post(
  "/logout",
  logoutController
);

router.post(
  "/logout-all",
  requireAuth,
  logoutAllController
);

router.post(
  "/refresh",
  refreshLimiter,
  refreshController
)

router.post(
  "/forgot-password",
  forgotPasswordLimiter,
  validate(forgotPasswordSchema),
  forgotPasswordController
);
router.post("/reset-password",
  resetPasswordLimiter,
  validate(resetPasswordSchema),
  resetPasswordController
);

router.post(
  "/change-password",
  requireAuth,
  changePasswordLimiter,
  validate(changePasswordSchema),
  changePasswordController
);

router.get(
  "/captcha",
  generateCaptchaController
);
export default router;