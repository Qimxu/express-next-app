import { Router, Request, Response } from "express";
import { db } from "../../core/utils/database";
import { redis } from "../../core/utils/redis";

const router = Router();

router.get("/", async (_req: Request, res: Response) => {
  const health = {
    status: "healthy",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || "development",
    version: process.env.npm_package_version || "1.0.0",
    services: {
      database: "unknown",
      redis: "unknown",
    },
  };

  let statusCode = 200;

  // Check database
  try {
    await db.raw("SELECT 1");
    health.services.database = "connected";
  } catch {
    health.services.database = "disconnected";
    health.status = "unhealthy";
    statusCode = 503;
  }

  // Check Redis
  try {
    const redisClient = await redis.connect();
    await redisClient.ping();
    health.services.redis = "connected";
  } catch {
    health.services.redis = "disconnected";
    health.status = "unhealthy";
    statusCode = 503;
  }

  res.status(statusCode).json(health);
});

// 路由配置导出 - health 路由公开，不添加 /api 前缀
export const path = "/health";
export const isPublic = true;
export { router };
