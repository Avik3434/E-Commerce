import express from "express";
import cors from "cors";

import { errorMiddleware } from "./middleware/error.middleware.js";
import { notFoundMiddleware } from "./middleware/not-found.middleware.js";

const app = express();

// Global Middleware
app.use(cors());
app.use(express.json());

// Test welcome
app.get('/', (_req, res) => {
  res.status(200).send("Backend is running")
})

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
