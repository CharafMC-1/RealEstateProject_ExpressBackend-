import swaggerJsdoc from "swagger-jsdoc";
import type { Options } from "swagger-jsdoc";

const options: Options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "Real Estate Management API",
      version: "1.0.0",
      description: "API documentation for the Real Estate Management backend.",
    },

    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3000}`,
        description: "Local development server",
      },
    ],

    tags: [
      {
        name: "Authentication",
        description: "Authentication and session management",
      },
      {
        name: "Employees",
        description: "Employee management operations",
      },
      {
        name: "Properties",
        description: "Property management operations",
      },
      {
        name: "Contracts",
        description: "Contract management operations",
      },
    ],

    components: {
      securitySchemes: {
        cookieAuth: {
          type: "apiKey",
          in: "cookie",
          name: "session",
          description: "Authentication using the HTTP-only session cookie.",
        },
      },
    },
  },

  // Files containing our Swagger documentation comments
  apis: ["./src/routes/*.ts", "./src/routes/*.js"],
};

export const swaggerSpec = swaggerJsdoc(options);
