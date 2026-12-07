import { Request, Response } from "express";

import {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} from "../services/employee.service.js";

// CREATE EMPLOYEE
export const createEmployeeController = async (req: Request, res: Response) => {
  try {
    const employee = await createEmployee(req.body);

    return res.status(201).json({
      message: "Employee created successfully",
      data: employee,
    });
  } catch (error) {
    console.error("Error creating employee:", error);

    return res.status(500).json({
      message: "Error creating employee",
    });
  }
};

// GET ALL EMPLOYEES (WITH PAGINATION)
export const getAllEmployeesController = async (
  req: Request,
  res: Response,
) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const employees = await getAllEmployees(page, limit);

    return res.status(200).json({
      message: "Employees retrieved successfully",
      data: employees,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error retrieving employees",
    });
  }
};

// GET EMPLOYEE BY ID
export const getEmployeeByIdController = async (
  req: Request,
  res: Response,
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid employee ID",
      });
    }

    const employee = await getEmployeeById(id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      message: "Employee retrieved successfully",
      data: employee,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error retrieving employee",
    });
  }
};

// UPDATE EMPLOYEE
export const updateEmployeeController = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid employee ID",
      });
    }

    const updateEmployeeInfo = req.body;

    const employee = await updateEmployee(id, updateEmployeeInfo);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      message: "Employee updated successfully",
      data: employee,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error updating employee",
    });
  }
};

// DELETE EMPLOYEE
export const deleteEmployeeController = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid employee ID",
      });
    }

    const employee = await deleteEmployee(id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      message: "Employee deleted successfully",
      data: employee,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error deleting employee",
    });
  }
};
