import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response, NextFunction } from "express";
import next from "next";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import path from "path";

import { config } from "./core/config";
import { logger } from "./core/utils/logger";
import { db } from "./core/utils/database";
import { redis } from "./core/utils/redis";
import { errorHandler } from "./middlewares/error.middleware";
import { rateLimiter } from "./middlewares/rate-limit.middleware";
import { securityHeaders } from "./middlewares/security.middleware";
import { loadControllers, mountRoutes } from "./core/router/loader";

// 初始化 Next.js
const nextApp = next({ dev: process.env.NODE_ENV !== "production", dir: "./" });
const nextHandler = nextApp.getRequestHandler();

async function main() {
  await nextApp.prepare();

  const app = express();
  const PORT = config.app.port || 3000;

  // Security middleware
  app.use(helmet());
  app.use(securityHeaders);
  app.use(
    cors({
      origin:
        config.app.env === "development"
          ? ["http://localhost:3000", "http://localhost:3001"]
          : process.env.FRONTEND_URL,
      credentials: true,
    }),
  );

  // Body parsing
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true, limit: "10mb" }));
  app.use(cookieParser());

  // Logging
  if (config.app.env !== "test") {
    app.use(
      morgan("combined", {
        stream: {
          write: (message: string) => logger.info(message.trim()),
        },
      }),
    );
  }

  // ===== 1. API 路由（优先，带速率限制）=====
  // 只对 /api 路径应用速率限制
  app.use("/api", rateLimiter);

  const modulesPath = path.join(__dirname, "modules");
  const routes = loadControllers(modulesPath);
  mountRoutes(app, routes);

  // ===== 2. Next.js 处理所有其他路由（兜底）=====
  app.all("*", (req: Request, res: Response) => {
    return nextHandler(req, res);
  });

  // ===== 3. 全局错误处理 =====
  app.use(errorHandler);

  // Bootstrap
  try {
    await db.initialize();
    await redis.connect();

    if (process.env.NODE_ENV !== "test") {
      app.listen(PORT, () => {
        logger.info(`🚀 Server running on port ${PORT}`);
        logger.info(`📊 Health check: http://localhost:${PORT}/health`);
        logger.info(`🌐 App URL: http://localhost:${PORT}`);
      });
    }
  } catch (error) {
    logger.error("Failed to start server:", error);
    process.exit(1);
  }

  // Graceful shutdown
  const gracefulShutdown = (signal: string) => {
    logger.info(`Received ${signal}. Starting graceful shutdown...`);
    db.close();
    redis.disconnect();
    process.exit(0);
  };

  process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
  process.on("SIGINT", () => gracefulShutdown("SIGINT"));
}

main().catch((err) => {
  console.error("Failed to start application:", err);
  process.exit(1);
});
