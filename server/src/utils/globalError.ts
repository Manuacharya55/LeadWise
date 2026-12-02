import type { Request, Response, NextFunction, ErrorRequestHandler, RequestHandler } from "express";
import { ApiError } from "./ApiError.js";

export const globalError: ErrorRequestHandler = (err, _req, res, _next) => {
  const statusCode = (err as ApiError).statusCode || 500;
  const message = err.message || "Internal server error";

  res.status(statusCode).json({
    success: false,
    message,
    errors: (err as ApiError).errors || [],
    stack: process.env.NODE_ENV !== "production" ? err.stack : undefined,
  });
};

export const notFoundHandler: RequestHandler = (req: Request, _res: Response, next: NextFunction) => {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};
