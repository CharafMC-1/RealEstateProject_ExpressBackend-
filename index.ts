import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";

import { db } from "./config/database.ts";

import authRoutes from "./src/routes/auth.ts";
import contractRoutes from "./src/routes/contract.ts";
import propertyRoutes from "./src/routes/property.routes.js";
import employeeRoutes from "./src/routes/employee.routes.js";

import { errorHandler } from "./src/middlewares/errorHandler.js";

const app = express();

const PORT = Number(process.env.PORT || 3000);

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is missing");
}

app.use(express.json());

app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/contract", contractRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/employees", employeeRoutes);

app.use(errorHandler);

db.query("SELECT NOW()")
  .then(() => {
    console.log("Database connected successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
    process.exit(1);
  });
