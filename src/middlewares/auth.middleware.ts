import { Request, Response, NextFunction } from "express";
import { verifyAccessToken, TokenPayload } from "../core/utils/jwt";
import { redis } from "../core/utils/redis";

interface AuthenticatedRequest extends Request {
  user?: TokenPayload;
}

export async function authMiddleware(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    const token = authHeader.substring(7);

    // Check if token is blacklisted
    const isBlacklisted = await redis.isBlacklisted(token);
    if (isBlacklisted) {
      res.status(401).json({
        success: false,
        message: "Token has been revoked",
      });
      return;
    }

    const payload = await verifyAccessToken(token);
    req.user = payload;

    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
}

export async function optionalAuthMiddleware(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.substring(7);
      const isBlacklisted = await redis.isBlacklisted(token);

      if (!isBlacklisted) {
        const payload = await verifyAccessToken(token);
        req.user = payload;
      }
    }

    next();
  } catch {
    // Silent fail for optional auth
    next();
  }
}

export function requireRole(roles: string[]) {
  return (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: "Insufficient permissions",
      });
      return;
    }

    next();
  };
}

export { AuthenticatedRequest };
