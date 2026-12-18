import { rateLimit } from "express-rate-limit";
import { AppError } from "../shared/errors/app-error.js";

export const resendLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20, // 20 requests per IP per window
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, _res, next) => {
    next(new AppError("Too many requests. Please try again later.", 429));
  },
});