import rateLimit from "express-rate-limit";
import { ApiResponse } from "../utils/ApiResponse";

const isDev = () => process.env.NODE_ENV === "development";

export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 600,
  standardHeaders: true,
  legacyHeaders: false,
  skip: isDev,
  handler: (_req, res) => {
    res.status(429).json(
      ApiResponse.error("Too many requests. Please wait a moment before trying again.")
    );
  },
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  skip: isDev,
  handler: (_req, res) => {
    res.status(429).json(
      ApiResponse.error("Too many login attempts. Please wait 15 minutes before trying again.")
    );
  },
});

export const topUpLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  skip: isDev,
  handler: (_req, res) => {
    res.status(429).json(
      ApiResponse.error("Too many top-up requests. Please wait an hour.")
    );
  },
});