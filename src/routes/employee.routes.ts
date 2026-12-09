import { Router } from "express";

import {
  createEmployeeController,
  getAllEmployeesController,
  getEmployeeByIdController,
  updateEmployeeController,
  deleteEmployeeController,
} from "../controllers/employee.controller.js";

import {
  createEmployeeSchema,
  updateEmployeeSchema,
} from "../validations/employee.validation.js";

import { validate } from "../middlewares/validate.middleware.js";

const router = Router();

/**
 * @swagger
 * /api/employees:
 *   post:
 *     summary: Create a new employee
 *     tags: [Employees]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - role
 *               - password
 *               - email
 *               - phoneNumber
 *               - gender
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               role:
 *                 type: string
 *                 example: employee
 *               password:
 *                 type: string
 *                 example: Password123
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               phoneNumber:
 *                 type: integer
 *                 example: 3123456
 *               gender:
 *                 type: string
 *                 enum: [Male, Female]
 *                 example: Male
 *     responses:
 *       201:
 *         description: Employee created successfully.
 *       400:
 *         description: Invalid employee data.
 *       409:
 *         description: Employee with this information already exists.
 *       500:
 *         description: Internal server error.
 */
router.post("/", validate(createEmployeeSchema), createEmployeeController);

/**
 * @swagger
 * /api/employees:
 *   get:
 *     summary: Get all employees
 *     tags: [Employees]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number.
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of employees per page.
 *     responses:
 *       200:
 *         description: Employees retrieved successfully.
 *       400:
 *         description: Invalid pagination parameters.
 *       500:
 *         description: Internal server error.
 */
router.get("/", getAllEmployeesController);

/**
 * @swagger
 * /api/employees/{id}:
 *   get:
 *     summary: Get an employee by ID
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Employee ID.
 *     responses:
 *       200:
 *         description: Employee retrieved successfully.
 *       400:
 *         description: Invalid employee ID.
 *       404:
 *         description: Employee not found.
 *       500:
 *         description: Internal server error.
 */
router.get("/:id", getEmployeeByIdController);

/**
 * @swagger
 * /api/employees/{id}:
 *   put:
 *     summary: Update an employee
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Employee ID.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Employee fields to update.
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Smith
 *               role:
 *                 type: string
 *                 example: manager
 *               password:
 *                 type: string
 *                 example: NewPassword123
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john.smith@example.com
 *               phoneNumber:
 *                 type: integer
 *                 example: 3123456
 *               gender:
 *                 type: string
 *                 enum: [Male, Female]
 *                 example: Male
 *     responses:
 *       200:
 *         description: Employee updated successfully.
 *       400:
 *         description: Invalid employee ID or request data.
 *       404:
 *         description: Employee not found.
 *       409:
 *         description: Employee with this information already exists.
 *       500:
 *         description: Internal server error.
 */
router.put("/:id", validate(updateEmployeeSchema), updateEmployeeController);

/**
 * @swagger
 * /api/employees/{id}:
 *   delete:
 *     summary: Delete an employee
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Employee ID.
 *     responses:
 *       200:
 *         description: Employee deleted successfully.
 *       400:
 *         description: Invalid employee ID.
 *       404:
 *         description: Employee not found.
 *       500:
 *         description: Internal server error.
 */
router.delete("/:id", deleteEmployeeController);

export default router;
