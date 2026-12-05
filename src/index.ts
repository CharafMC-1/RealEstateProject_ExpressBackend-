import express from "express";
import cors from "cors";

// Import property routes
import propertyRoutes from "./routes/property.routes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Property routes
app.use("/api/properties", propertyRoutes);

// Server port
const PORT = 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
