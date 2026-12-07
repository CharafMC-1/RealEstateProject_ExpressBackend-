import type { Request, Response, NextFunction } from "express";

import { LoginRequest } from "../../dto/loginRequest.ts";

import { loginEmployee, getCurrentEmployee } from "../services/auth.ts";
import path from "node:path";
import { AppError } from "../utils/AppError.js";
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 15 * 60 * 1000,
};

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const data = LoginRequest.parse(req.body);

    const result = await loginEmployee(data);

    if (!result) {
      throw new AppError("Invalid email or password", 401);
    }
    res.cookie("session", result.token, { ...cookieOptions });

    res.status(200).json({
      user: result.user,
    });
  } catch (error) {
    next(error);
  }
}

export async function me(req: Request, res: Response, next: NextFunction) {
  try {
    const employee = await getCurrentEmployee(req.userId!);

    if (!employee) {
      throw new AppError("Employee not found", 404);
    }

    res.status(200).json({ user: employee });
  } catch (error) {
    next(error);
  }
}

export function logout(req: Request, res: Response) {
  res.clearCookie("session", cookieOptions);

  res.status(200).json({
    message: "Logged out successfully",
  });
}
