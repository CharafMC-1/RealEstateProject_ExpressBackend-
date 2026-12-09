import { Router } from "express";
import * as contractController from "../controllers/contract.ts";
import { authenticate } from "../middlewares/auth.ts";

const router = Router();

// Apply authentication to all contract endpoints
router.use(authenticate);

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateContractRequest:
 *       type: object
 *       required:
 *         - customer_id
 *         - property_id
 *         - type
 *         - expiry_Date
 *         - totalPrice
 *         - first_installement
 *       properties:
 *         customer_id:
 *           type: integer
 *           minimum: 1
 *           example: 1
 *         property_id:
 *           type: integer
 *           minimum: 1
 *           example: 2
 *         type:
 *           type: string
 *           minLength: 1
 *           example: Rent
 *         expiry_Date:
 *           type: string
 *           format: date
 *           example: "2027-12-31"
 *         totalPrice:
 *           type: number
 *           exclusiveMinimum: 0
 *           example: 15000
 *         first_installement:
 *           type: number
 *           minimum: 0
 *           description: Must not exceed totalPrice.
 *           example: 3000
 *
 *     UpdateContractRequest:
 *       type: object
 *       required:
 *         - property_id
 *         - type
 *         - expiry_Date
 *         - totalPrice
 *         - first_installement
 *       properties:
 *         property_id:
 *           type: integer
 *           minimum: 1
 *           example: 2
 *         type:
 *           type: string
 *           minLength: 1
 *           example: Rent
 *         expiry_Date:
 *           type: string
 *           format: date
 *           example: "2027-12-31"
 *         totalPrice:
 *           type: number
 *           exclusiveMinimum: 0
 *           example: 15000
 *         first_installement:
 *           type: number
 *           minimum: 0
 *           description: Must not exceed totalPrice.
 *           example: 3000
 *
 *     Contract:
 *       type: object
 *       description: Contract object returned by the contract service.
 *       additionalProperties: true
 *
 *     ContractError:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: Invalid contract data
 */

/**
 * @swagger
 * /api/contract:
 *   post:
 *     summary: Create a contract
 *     description: Creates a contract for a customer and property. The employee ID is taken from the authenticated user.
 *     tags:
 *       - Contracts
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateContractRequest'
 *     responses:
 *       201:
 *         description: Contract created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Contract created successfully
 *                 contract:
 *                   $ref: '#/components/schemas/Contract'
 *       400:
 *         description: Invalid contract data. This includes a first installment greater than the total price.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ContractError'
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Failed to create contract
 */
router.post("/", contractController.createContract);

/**
 * @swagger
 * /api/contract:
 *   get:
 *     summary: Get all contracts
 *     description: Retrieves contracts using pagination.
 *     tags:
 *       - Contracts
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number.
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Number of contracts per page.
 *     responses:
 *       200:
 *         description: Contracts retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               description: Paginated result returned by the contract service.
 *               additionalProperties: true
 *       400:
 *         description: Invalid pagination parameters
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Failed to retrieve contracts
 */
router.get("/", contractController.getAllContracts);

/**
 * @swagger
 * /api/contract/{id}:
 *   get:
 *     summary: Get a contract by ID
 *     tags:
 *       - Contracts
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Contract ID.
 *     responses:
 *       200:
 *         description: Contract retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 contract:
 *                   $ref: '#/components/schemas/Contract'
 *       400:
 *         description: Invalid contract ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Contract not found
 *       500:
 *         description: Failed to retrieve contract
 */
router.get("/:id", contractController.getContractById);

/**
 * @swagger
 * /api/contract/{id}:
 *   put:
 *     summary: Update a contract
 *     description: Updates the contract details. The customer ID is not part of the update request.
 *     tags:
 *       - Contracts
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Contract ID.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateContractRequest'
 *     responses:
 *       200:
 *         description: Contract updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Contract updated successfully
 *                 contract:
 *                   $ref: '#/components/schemas/Contract'
 *       400:
 *         description: Invalid contract ID or contract data
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Contract not found
 *       500:
 *         description: Failed to update contract
 */
router.put("/:id", contractController.updateContract);

/**
 * @swagger
 * /api/contract/{id}/status:
 *   patch:
 *     summary: Archive or reactivate a contract
 *     description: Toggles the contract status between active and inactive.
 *     tags:
 *       - Contracts
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Contract ID.
 *     responses:
 *       200:
 *         description: Contract status changed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   examples:
 *                     archived:
 *                       value: Contract archived successfully
 *                     reactivated:
 *                       value: Contract reactivated successfully
 *                 contract:
 *                   $ref: '#/components/schemas/Contract'
 *       400:
 *         description: Invalid contract ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Contract not found
 *       500:
 *         description: Failed to change contract status
 */
router.patch("/:id/status", contractController.toggleContractStatus);

export default router;
