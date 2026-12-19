import { Router } from "express";
import {
  registerController,
  verifyEmailController,
} from "./auth.controller.js";
import {
  registerSchema,
  verifyEmailSchema,
} from "./auth.validation.js";
import { validate } from "../../middleware/validate.middleware.js";
import { resendLimiter, verifyEmailLimiter, registerLimiter } from "../../middleware/rate-limit.middleware.js";
import { resendVerificationSchema } from "./auth.validation.js";
import { resendVerificationController } from "./auth.controller.js";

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
export default router;