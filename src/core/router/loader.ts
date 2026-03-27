import { Router, Request, Response } from "express";
import fs from "fs";
import path from "path";

interface RouteConfig {
  path: string;
  router: Router;
  isPublic?: boolean;
}

/**
 * 自动扫描并加载所有模块的 controller
 * @param modulesPath - 模块目录路径
 * @returns RouteConfig[] - 路由配置数组
 */
export function loadControllers(modulesPath: string): RouteConfig[] {
  const routes: RouteConfig[] = [];

  // 检查模块目录是否存在
  if (!fs.existsSync(modulesPath)) {
    return routes;
  }

  // 读取模块目录
  const modules = fs.readdirSync(modulesPath, { withFileTypes: true });

  for (const module of modules) {
    if (!module.isDirectory()) continue;

    const modulePath = path.join(modulesPath, module.name);
    const controllerPath = path.join(
      modulePath,
      `${module.name}.controller.ts`,
    );

    // 检查 controller 文件是否存在
    if (fs.existsSync(controllerPath)) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        const controller = require(controllerPath);

        // 支持多种导出方式
        if (controller.default) {
          // 导出默认对象 { path, router, isPublic }
          if (
            typeof controller.default === "object" &&
            controller.default.router
          ) {
            routes.push({
              path: controller.default.path || `/${module.name}`,
              router: controller.default.router,
              isPublic: controller.default.isPublic || false,
            });
          }
          // 导出默认 Router 实例
          else if (controller.default.name === "router") {
            routes.push({
              path: `/${module.name}`,
              router: controller.default,
              isPublic: module.name === "health",
            });
          }
        }
        // 命名导出 router
        else if (controller.router) {
          routes.push({
            path: controller.path || `/${module.name}`,
            router: controller.router,
            isPublic: controller.isPublic || false,
          });
        }
      } catch (error) {
        console.error(`Failed to load controller: ${controllerPath}`, error);
      }
    }
  }

  return routes;
}

/**
 * 将路由挂载到 Express 应用
 * @param app - Express 应用实例
 * @param routes - 路由配置数组
 * @param prefix - API 前缀
 */
export function mountRoutes(
  app: import("express").Application,
  routes: RouteConfig[],
  prefix: string = "/api",
): void {
  for (const route of routes) {
    const fullPath = route.isPublic ? route.path : `${prefix}${route.path}`;

    app.use(fullPath, route.router);
    console.log(`✓ Mounted: ${fullPath}`);
  }
}
