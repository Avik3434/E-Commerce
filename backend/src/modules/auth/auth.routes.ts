import { Router } from "express";
import { registerController } from "./auth.controller.js";
import { registerSchema } from "./auth.validation.js";
import { validate } from "../../middleware/validate.middleware.js";

const router = Router();

router.post(
  "/register",
  validate(registerSchema),
  registerController
);

export default router;