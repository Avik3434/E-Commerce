import { rateLimit } from "express-rate-limit";
import { AppError } from "../shared/errors/app-error.js";

function createLimiter(windowMs: number, limit: number) {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req, _res, next) => {
      next(new AppError("Too many requests. Please try again later.", 429));
    },
  })
}

export const registerLimiter = createLimiter(60 * 60 * 1000, 10);      // 10/hour
export const verifyEmailLimiter = createLimiter(15 * 60 * 1000, 10);   // 10/15 min
export const resendLimiter = createLimiter(15 * 60 * 1000, 5);  