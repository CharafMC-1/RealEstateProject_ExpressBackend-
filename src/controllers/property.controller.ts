import type { Request, Response } from "express";

import {
  createProperty,
  getAllProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
} from "../services/property.service.js";

export const createPropertyController = async (req: Request, res: Response) => {
  try {
    const property = await createProperty(req.body);

    return res.status(201).json({
      message: "Property created successfully",
      data: property,
    });
  } catch (error) {
    console.error("Error creating property:", error);

    return res.status(500).json({
      message: "Error creating property",
    });
  }
};

export const getAllPropertiesController = async (
  req: Request,
  res: Response,
) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const properties = await getAllProperties(page, limit);

    return res.status(200).json({
      message: "Properties retrieved successfully",
      data: properties,
    });
  } catch (error) {
    console.error("Error retrieving properties:", error);

    return res.status(500).json({
      message: "Error retrieving properties",
    });
  }
};

export const getPropertyByIdController = async (
  req: Request,
  res: Response,
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid property ID",
      });
    }

    const property = await getPropertyById(id);

    if (!property) {
      return res.status(404).json({
        message: "Property not found",
      });
    }

    return res.status(200).json({
      message: "Property retrieved successfully",
      data: property,
    });
  } catch (error) {
    console.error("Error retrieving property:", error);

    return res.status(500).json({
      message: "Error retrieving property",
    });
  }
};

export const updatePropertyController = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid property ID",
      });
    }

    const property = await updateProperty(id, req.body);

    if (!property) {
      return res.status(404).json({
        message: "Property not found",
      });
    }

    return res.status(200).json({
      message: "Property updated successfully",
      data: property,
    });
  } catch (error) {
    console.error("Error updating property:", error);

    return res.status(500).json({
      message: "Error updating property",
    });
  }
};
export const deletePropertyController = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid property ID",
      });
    }

    const property = await deleteProperty(id);

    if (!property) {
      return res.status(404).json({
        message: "Property not found",
      });
    }

    return res.status(200).json({
      message: "Property deleted successfully",
      data: property,
    });
  } catch (error) {
    console.error("Error deleting property:", error);

    if (
      error instanceof Error &&
      error.message === "Cannot delete a sold or rented property"
    ) {
      return res.status(400).json({
        message: error.message,
      });
    }

    return res.status(500).json({
      message: "Error deleting property",
    });
  }
};
