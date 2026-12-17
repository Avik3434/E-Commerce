import express from "express";
import cors from "cors";

import { env } from "./config/env.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import { notFoundMiddleware } from "./middleware/not-found.middleware.js";

import authRoutes from "./modules/auth/auth.routes.js";

const app = express();

// Global Middleware
app.use(cors({ origin: new URL(env.FRONTEND_URL).origin }));
app.use(express.json());

// Test welcome
app.get('/', (_req, res) => {
  res.status(200).send("Backend is running")
})
// Auth post
app.use('/api/auth', authRoutes)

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
app.use(errorMiddleware)

export default app;
