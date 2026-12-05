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

router.post("/", validate(createPropertySchema), createPropertyController);
router.get("/", getAllPropertiesController);
router.get("/:id", getPropertyByIdController);
router.patch("/:id", validate(updatePropertySchema), updatePropertyController);
router.delete("/:id", deletePropertyController);

export default router;
