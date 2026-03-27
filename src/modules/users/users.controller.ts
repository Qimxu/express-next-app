import { Router, Request, Response, NextFunction } from "express";
import { z } from "zod";
import { UsersService } from "./users.service";
import { authMiddleware, requireRole } from "../../middlewares/auth.middleware";
import {
  validateBody,
  validateQuery,
  validateParams,
} from "../../middlewares/validation.middleware";
import { AuthenticatedRequest } from "../../middlewares/auth.middleware";

const router = Router();
const usersService = new UsersService();

// Validation schemas
const createUserSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z
    .string()
    .min(6)
    .max(128, "Password must not exceed 128 characters"),
  role: z.enum(["admin", "user"]).default("user"),
});

const updateUserSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  email: z.string().email().optional(),
  role: z.enum(["admin", "user"]).optional(),
  is_active: z.boolean().optional(),
});

const querySchema = z.object({
  page: z.string().optional().default("1").transform(Number),
  limit: z.string().optional().default("10").transform(Number),
  search: z.string().optional(),
});

const paramsSchema = z.object({
  id: z.string().transform(Number),
});

// Get current user profile
router.get(
  "/profile",
  authMiddleware,
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const user = await usersService.findById(req.user!.userId);
      res.json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  },
);

// Get all users (admin only)
router.get(
  "/",
  authMiddleware,
  requireRole(["admin"]),
  validateQuery(querySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page, limit, search } = req.query as unknown as {
        page: number;
        limit: number;
        search?: string;
      };
      const result = await usersService.findAll({ page, limit, search });
      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },
);

// Get user by ID (admin only)
router.get(
  "/:id",
  authMiddleware,
  requireRole(["admin"]),
  validateParams(paramsSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as unknown as { id: number };
      const user = await usersService.findById(id);
      res.json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  },
);

// Create user (admin only)
router.post(
  "/",
  authMiddleware,
  requireRole(["admin"]),
  validateBody(createUserSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await usersService.create(req.body);
      res.status(201).json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  },
);

// Update user (admin only)
router.patch(
  "/:id",
  authMiddleware,
  requireRole(["admin"]),
  validateParams(paramsSchema),
  validateBody(updateUserSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as unknown as { id: number };
      const user = await usersService.update(id, req.body);
      res.json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  },
);

// Delete user (admin only)
router.delete(
  "/:id",
  authMiddleware,
  requireRole(["admin"]),
  validateParams(paramsSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as unknown as { id: number };
      await usersService.delete(id);
      res.json({
        success: true,
        message: "User deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  },
);

// 路由配置导出
export const path = "/users";
export const isPublic = false;
export { router };
