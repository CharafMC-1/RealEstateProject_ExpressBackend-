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

router.post("/", validate(createEmployeeSchema), createEmployeeController);
router.get("/", getAllEmployeesController);
router.get("/:id", getEmployeeByIdController);
router.patch("/:id", validate(updateEmployeeSchema), updateEmployeeController);
router.delete("/:id", deleteEmployeeController);

export default router;
