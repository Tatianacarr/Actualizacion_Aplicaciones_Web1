import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec, swaggerJsonSpec } from "./config/swagger.js";

import authRoutes from "./routes/authRoutes.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";

const app = express();

app.set("etag", false);

app.use("/api", (req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
});

// Permite crear solicitudes desde el frontend
app.use(cors({
    origin: "http://localhost:5173"
}));

// Recibir JSON
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
    res.json({
        mensaje: "API veterinaria funcionando correctamente - Angui Fierro"
    });
});

// Documentación de la API con Swagger (Comentarios JSDoc con YAML)
app.use(
    "/api-docs",
    swaggerUi.serveFiles(swaggerSpec),
    swaggerUi.setup(swaggerSpec)
);

// Documentación de la API desde el archivo swagger.json
app.use(
    "/api-docs-json",
    swaggerUi.serveFiles(swaggerJsonSpec),
    swaggerUi.setup(swaggerJsonSpec)
);

// Rutas de autenticación
app.use("/api/auth", authRoutes);

app.use((req, res) => {
    res.status(404).json({
        mensaje: "Ruta no encontrada"
    });
});

app.use(errorMiddleware);

export default app;
