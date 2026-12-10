import { readFileSync } from "node:fs";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import YAML from "yaml";
import authRoutes from "./routes/authRoutes.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";

const documentacion = YAML.parse(
  readFileSync(new URL("./docs/openapi.yaml", import.meta.url), "utf8")
);

const app = express();

app.disable("x-powered-by");

// Documentación de la API (Swagger)
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(documentacion, {
  customSiteTitle: "MK Accounting Solutions - API"
}));

// Cabeceras de seguridad
app.use(helmet());

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

// Limita el tamaño del cuerpo de las peticiones
app.use(express.json({ limit: "10kb" }));

app.get("/", (req, res) => {
  res.json({
    mensaje: "API de MK Accounting Solutions funcionando correctamente"
  });
});

app.use("/api/auth", authRoutes);

app.use((req, res) => {
  res.status(404).json({
    mensaje: "Ruta no encontrada"
  });
});

app.use(errorMiddleware);

export default app;
