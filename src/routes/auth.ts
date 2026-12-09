import { Router } from "express";

import { login, me, logout } from "../controllers/auth.ts";

import { authenticate } from "../middlewares/auth.ts";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Authentication
 *   description: Authentication and session management
 */

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login an employee
 *     description: Authenticates an employee and creates a session cookie.
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: employee@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Login successful. A session cookie is set.
 *       400:
 *         description: Invalid request data.
 *       401:
 *         description: Invalid email or password.
 *       500:
 *         description: Internal server error.
 */
router.post("/login", login);

/**
 * @swagger
 * /api/auth/me:
 *   get:
 *     summary: Get the currently authenticated employee
 *     description: Returns information about the employee associated with the current session.
 *     tags: [Authentication]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Current employee retrieved successfully.
 *       401:
 *         description: Missing, invalid, or expired session.
 *       404:
 *         description: Employee not found.
 *       500:
 *         description: Internal server error.
 */
router.get("/me", authenticate, me);

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Logout an employee
 *     description: Clears the current session cookie.
 *     tags: [Authentication]
 *     responses:
 *       200:
 *         description: Logged out successfully.
 *       500:
 *         description: Internal server error.
 */
router.post("/logout", logout);

export default router;
