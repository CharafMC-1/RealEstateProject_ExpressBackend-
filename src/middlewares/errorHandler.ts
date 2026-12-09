import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import { ZodError } from "zod";

interface DatabaseError extends Error {
  code?: string;
  detail?: string;
}

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  // Log the actual error for debugging
  console.error("ERROR RECEIVED:", err);
  console.error("DATABASE ERROR CODE:", (err as DatabaseError).code);
  console.error("DATABASE ERROR DETAIL:", (err as DatabaseError).detail);

  // 1. Handle application errors
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
    return;
  }

  // 2. Handle validation errors
  if (err instanceof ZodError) {
    res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: err.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  // 3. Handle PostgreSQL errors
  const dbError = err as DatabaseError;

  switch (dbError.code) {
    case "23505":
      res.status(409).json({
        success: false,
        message: "A record with this information already exists",
      });
      return;

    case "23503":
      res.status(400).json({
        success: false,
        message: "Invalid reference: the related record does not exist",
      });
      return;

    case "23502":
      res.status(400).json({
        success: false,
        message: "A required field is missing",
      });
      return;

    case "22P02":
      res.status(400).json({
        success: false,
        message: "Invalid data format",
      });
      return;

    case "23514":
      res.status(400).json({
        success: false,
        message: "The provided data violates a database constraint",
      });
      return;
  }

  // 4. Handle unexpected errors
  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
}
