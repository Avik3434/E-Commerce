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
import { resendLimiter, verifyEmailLimiter, registerLimiter, loginLimiter, refreshLimiter } from "../../middleware/rate-limit.middleware.js";
import { resendVerificationSchema, loginSchema } from "./auth.validation.js";
import { resendVerificationController, loginController } from "./auth.controller.js";
import { requireAuth } from "../../middleware/require.auth.middleware.js";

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
export default router;