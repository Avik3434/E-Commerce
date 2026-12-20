// middleware/require-auth.middleware.ts
import type { RequestHandler } from "express";
import { AppError } from "../shared/errors/app-error.js";
import { verifyAccessToken } from "../shared/utils/access-token.js";

export const requireAuth: RequestHandler = async (req, _res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
      throw new AppError("Authentication required", 401);
    }
    req.auth = await verifyAccessToken(header.slice(7));
    next();
  } catch (error) {
    next(error instanceof AppError ? error : new AppError("Invalid or expired access token", 401));
  }
};