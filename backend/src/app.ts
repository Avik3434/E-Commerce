import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import { env } from "./config/env.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import { notFoundMiddleware } from "./middleware/not-found.middleware.js";

import authRoutes from "./modules/auth/auth.routes.js";

const app = express();

app.disable("x-powered-by");

// Enable only when deployed behind a correctly configured proxy.
// app.set("trust proxy", 1);

app.use(helmet());

app.use(
  cors({
    origin: new URL(env.FRONTEND_URL).origin,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  })
);

app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

// Welcome route
app.get("/", (_req, res) => {
  res.status(200).send("Backend is running");
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "E-commerce API is running",
  });
});

// Handle unknown routes
app.use(notFoundMiddleware);

// Centralized error handler
app.use(errorMiddleware);

export default app;
