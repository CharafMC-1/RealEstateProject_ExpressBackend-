import { Router } from "express";

import {
  createPropertyController,
  getAllPropertiesController,
  getPropertyByIdController,
  updatePropertyController,
  deletePropertyController,
} from "../controllers/property.controller.js";

import { validate } from "../middlewares/validate.middleware.js";

import {
  createPropertySchema,
  updatePropertySchema,
} from "../validations/property.validation.js";

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Property:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: Apartment in Beirut
 *         price:
 *           type: number
 *           example: 150000
 *         is_furnished:
 *           type: boolean
 *           example: true
 *         location:
 *           type: string
 *           example: Beirut
 *         area:
 *           type: number
 *           example: 150
 *         rooms_number:
 *           type: integer
 *           nullable: true
 *           example: 3
 *         floor:
 *           type: integer
 *           example: 2
 *         is_sold:
 *           type: boolean
 *           example: false
 *         is_rent:
 *           type: boolean
 *           example: true
 *         owner:
 *           type: string
 *           nullable: true
 *           example: "John Doe"
 *
 *     CreateProperty:
 *       type: object
 *       required:
 *         - name
 *         - price
 *         - is_furnished
 *         - location
 *         - area
 *         - floor
 *       properties:
 *         name:
 *           type: string
 *           example: Apartment in Beirut
 *         price:
 *           type: number
 *           example: 150000
 *         is_furnished:
 *           type: boolean
 *           example: true
 *         location:
 *           type: string
 *           example: Beirut
 *         area:
 *           type: number
 *           example: 150
 *         rooms_number:
 *           type: integer
 *           nullable: true
 *           example: 3
 *         floor:
 *           type: integer
 *           minimum: 0
 *           example: 2
 *         is_sold:
 *           type: boolean
 *           example: false
 *         is_rent:
 *           type: boolean
 *           example: true
 *         owner:
 *           type: string
 *           nullable: true
 *           example: "John Doe"
 *
 *     UpdateProperty:
 *       type: object
 *       required:
 *         - name
 *         - price
 *         - is_furnished
 *         - location
 *         - area
 *         - rooms_number
 *         - floor
 *         - is_sold
 *         - is_rent
 *         - owner
 *       properties:
 *         name:
 *           type: string
 *           example: Apartment in Beirut
 *         price:
 *           type: number
 *           example: 160000
 *         is_furnished:
 *           type: boolean
 *           example: true
 *         location:
 *           type: string
 *           example: Beirut
 *         area:
 *           type: number
 *           example: 160
 *         rooms_number:
 *           type: integer
 *           nullable: true
 *           example: 3
 *         floor:
 *           type: integer
 *           minimum: 0
 *           example: 2
 *         is_sold:
 *           type: boolean
 *           example: false
 *         is_rent:
 *           type: boolean
 *           example: true
 *         owner:
 *           type: string
 *           nullable: true
 *           example: "John Doe"
 */

/**
 * @swagger
 * /api/properties:
 *   post:
 *     summary: Create a new property
 *     tags: [Properties]
 *     description: Creates a property with the provided details.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateProperty'
 *     responses:
 *       201:
 *         description: Property created successfully
 *       400:
 *         description: Validation failed or invalid property data
 *       500:
 *         description: Internal server error
 */
router.post("/", validate(createPropertySchema), createPropertyController);

/**
 * @swagger
 * /api/properties:
 *   get:
 *     summary: Get all properties
 *     tags: [Properties]
 *     description: Retrieves the list of properties.
 *     responses:
 *       200:
 *         description: Properties retrieved successfully
 *       500:
 *         description: Internal server error
 */
router.get("/", getAllPropertiesController);

/**
 * @swagger
 * /api/properties/{id}:
 *   get:
 *     summary: Get a property by ID
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Property ID
 *     responses:
 *       200:
 *         description: Property retrieved successfully
 *       400:
 *         description: Invalid property ID
 *       404:
 *         description: Property not found
 *       500:
 *         description: Internal server error
 */
router.get("/:id", getPropertyByIdController);

/**
 * @swagger
 * /api/properties/{id}:
 *   put:
 *     summary: Update a property
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Property ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateProperty'
 *     responses:
 *       200:
 *         description: Property updated successfully
 *       400:
 *         description: Validation failed or invalid property data
 *       404:
 *         description: Property not found
 *       500:
 *         description: Internal server error
 */
router.put("/:id", validate(updatePropertySchema), updatePropertyController);

/**
 * @swagger
 * /api/properties/{id}:
 *   delete:
 *     summary: Delete a property
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Property ID
 *     responses:
 *       200:
 *         description: Property deleted successfully
 *       400:
 *         description: Cannot delete a sold or rented property
 *       404:
 *         description: Property not found
 *       500:
 *         description: Internal server error
 */
router.delete("/:id", deletePropertyController);

export default router;
