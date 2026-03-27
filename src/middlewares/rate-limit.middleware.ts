import rateLimit from "express-rate-limit";
import { config } from "../core/config";

export const rateLimiter = rateLimit({
  windowMs: config.throttle.windowMs || 15 * 60 * 1000, // 15 minutes
  max: config.throttle.maxRequests || 100,
  message: {
    success: false,
    message: "Too many requests, please try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.path === "/health",
});

// Stricter limit for auth endpoints
export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  message: {
    success: false,
    message: "Too many authentication attempts, please try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});
