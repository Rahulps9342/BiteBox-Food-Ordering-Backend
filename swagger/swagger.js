
import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "Food Ordering Backend API",
      version: "1.0.0",
      description: "API documentation for Food Ordering Backend"
    },

    servers: [
      {
        url: "http://localhost:5555"
      }
    ],

    tags: [
      {
        name: "User",
        description: "User APIs"
      },
      {
        name: "Product",
        description: "Product APIs"
      }
    ]
  },

  apis: []
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
