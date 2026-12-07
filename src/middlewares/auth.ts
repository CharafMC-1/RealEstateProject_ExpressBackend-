import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";

declare global {
  namespace Express {
    interface Request {
      userId?: number;
    }
  }
}

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.session;

  if (!token) {
    res.status(401).json({ error: "Please log in" });
    return;
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!, {
      algorithms: ["HS256"],
    });
    if (typeof payload === "string" || typeof payload.userId !== "number" || !Number.isSafeInteger(payload.userId) || payload.userId <= 0) {
      throw new Error("Invalid token");
    }

    req.userId = payload.userId;

    next();
  } catch {
    res.status(401).json({
      error: "Invalid or expired session",
    });
  }
}
