import type { Request, Response, NextFunction } from "express";

import { AppError } from "../utils/AppError.js";

import {
  createProperty,
  getAllProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
} from "../services/property.service.js";

// CREATE PROPERTY
export const createPropertyController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const property = await createProperty(req.body);

    return res.status(201).json({
      success: true,
      message: "Property created successfully",
      data: property,
    });
  } catch (error) {
    return next(error);
  }
};

// GET ALL PROPERTIES (WITH PAGINATION)
export const getAllPropertiesController = async (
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

    const properties = await getAllProperties(page, limit);

    return res.status(200).json({
      success: true,
      message: "Properties retrieved successfully",
      data: properties,
    });
  } catch (error) {
    return next(error);
  }
};

// GET PROPERTY BY ID
export const getPropertyByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError("Invalid property ID", 400);
    }

    const property = await getPropertyById(id);

    if (!property) {
      throw new AppError("Property not found", 404);
    }

    return res.status(200).json({
      success: true,
      message: "Property retrieved successfully",
      data: property,
    });
  } catch (error) {
    return next(error);
  }
};

// UPDATE PROPERTY
export const updatePropertyController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError("Invalid property ID", 400);
    }

    const property = await updateProperty(id, req.body);

    if (!property) {
      throw new AppError("Property not found", 404);
    }

    return res.status(200).json({
      success: true,
      message: "Property updated successfully",
      data: property,
    });
  } catch (error) {
    return next(error);
  }
};

// DELETE PROPERTY
export const deletePropertyController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError("Invalid property ID", 400);
    }

    const property = await deleteProperty(id);

    if (!property) {
      throw new AppError("Property not found", 404);
    }

    return res.status(200).json({
      success: true,
      message: "Property deleted successfully",
      data: property,
    });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Cannot delete a sold or rented property"
    ) {
      return next(new AppError(error.message, 400));
    }

    return next(error);
  }
};
