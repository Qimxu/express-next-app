import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";

export function validateBody(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors: Record<string, string> = {};
        error.issues.forEach((err) => {
          const path = err.path.join(".");
          errors[path] = err.message;
        });

        res.status(422).json({
          success: false,
          message: "Validation failed",
          errors,
        });
        return;
      }

      res.status(422).json({
        success: false,
        message: "Validation failed",
      });
    }
  };
}

export function validateQuery(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const result = schema.parse(req.query);
      req.query = result as typeof req.query;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors: Record<string, string> = {};
        error.issues.forEach((err) => {
          const path = err.path.join(".");
          errors[path] = err.message;
        });

        res.status(422).json({
          success: false,
          message: "Validation failed",
          errors,
        });
        return;
      }

      res.status(422).json({
        success: false,
        message: "Validation failed",
      });
    }
  };
}

export function validateParams(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const result = schema.parse(req.params);
      req.params = result as typeof req.params;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors: Record<string, string> = {};
        error.issues.forEach((err) => {
          const path = err.path.join(".");
          errors[path] = err.message;
        });

        res.status(422).json({
          success: false,
          message: "Validation failed",
          errors,
        });
        return;
      }

      res.status(422).json({
        success: false,
        message: "Validation failed",
      });
    }
  };
}
