import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import swaggerJSDoc from "swagger-jsdoc";

// 1. Documentación de clase (JSDoc + YAML)
const opciones = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "SmartVet API",
      version: "1.0.0",
      description: "API REST del sistema de gestión veterinaria SmartVet"
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Servidor de desarrollo"
      }
    ],
    tags: [
      {
        name: "Autenticación",
        description: "Gestión de usuarios y autenticación"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    }
  },
  apis: ["./src/routes/*.js"]
};

const swaggerSpec = swaggerJSDoc(opciones);

// 2. Documentación desde archivo swagger.json
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const swaggerJsonPath = path.join(__dirname, "../docs/swagger.json");
const swaggerJsonSpec = JSON.parse(fs.readFileSync(swaggerJsonPath, "utf8"));

export { swaggerSpec, swaggerJsonSpec };
