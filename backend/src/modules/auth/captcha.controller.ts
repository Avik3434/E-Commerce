import type { Request, Response, NextFunction } from "express";
import { generateCaptcha } from "../../shared/services/captcha.service.js";

export async function generateCaptchaController(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const captcha = await generateCaptcha();

    res.status(200).json({
      success: true,
      data: captcha,
    });
  } catch (error) {
    next(error);
  }
}