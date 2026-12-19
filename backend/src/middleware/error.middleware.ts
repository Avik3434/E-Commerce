import type { ErrorRequestHandler } from "express";
import { AppError } from "../shared/errors/app-error.js";

export const errorMiddleware: ErrorRequestHandler = (err, _req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  // body-parser errors: respond without logging (err.body may hold secrets)
  if (err.type === "entity.too.large") {
    return res.status(413).json({ success: false, message: "Request body too large" });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, message: "Invalid JSON body" });
  }
  if (typeof err.status === "number" && err.status >= 400 && err.status < 500 && err.expose) {
    return res.status(err.status).json({ success: false, message: "Bad request" });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.details !== undefined ? { errors: err.details } : {}),
    });
  }

  console.error("Unexpected error:", err);
  return res.status(500).json({ success: false, message: "Internal server error" });
};