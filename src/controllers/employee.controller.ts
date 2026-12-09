import type { Request, Response, NextFunction } from "express";

import {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} from "../services/employee.service.js";

import { AppError } from "../utils/AppError.js";

// CREATE EMPLOYEE
export const createEmployeeController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.log("CREATE EMPLOYEE CONTROLLER REACHED");
  console.log("REQUEST BODY:", req.body);

  try {
    const employee = await createEmployee(req.body);

    return res.status(201).json({
      success: true,
      message: "Employee created successfully",
      data: employee,
    });
  } catch (error) {
    return next(error);
  }
};

// GET ALL EMPLOYEES (WITH PAGINATION)
export const getAllEmployeesController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    if (!Number.isInteger(page) || page < 1) {
      throw new AppError("Page must be a positive integer", 400);
    }

    if (!Number.isInteger(limit) || limit < 1) {
      throw new AppError("Limit must be a positive integer", 400);
    }

    const employees = await getAllEmployees(page, limit);

    return res.status(200).json({
      success: true,
      message: "Employees retrieved successfully",
      data: employees,
    });
  } catch (error) {
    return next(error);
  }
};

// GET EMPLOYEE BY ID
export const getEmployeeByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError("Invalid employee ID", 400);
    }

    const employee = await getEmployeeById(id);

    if (!employee) {
      throw new AppError("Employee not found", 404);
    }

    return res.status(200).json({
      success: true,
      message: "Employee retrieved successfully",
      data: employee,
    });
  } catch (error) {
    return next(error);
  }
};

// UPDATE EMPLOYEE
export const updateEmployeeController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError("Invalid employee ID", 400);
    }

    const updateEmployeeInfo = req.body;

    const employee = await updateEmployee(id, updateEmployeeInfo);

    if (!employee) {
      throw new AppError("Employee not found", 404);
    }

    return res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      data: employee,
    });
  } catch (error) {
    return next(error);
  }
};

// DELETE EMPLOYEE
export const deleteEmployeeController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError("Invalid employee ID", 400);
    }

    const employee = await deleteEmployee(id);

    if (!employee) {
      throw new AppError("Employee not found", 404);
    }

    return res.status(200).json({
      success: true,
      message: "Employee deleted successfully",
      data: employee,
    });
  } catch (error) {
    return next(error);
  }
};
