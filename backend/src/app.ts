import "reflect-metadata";
import express, { Express, Request, Response } from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerDocument } from "./swagger";
import apiRoutes from "./routes";
import { errorHandler } from "./middlewares/errorHandler";

export function createApp(): Express {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req: Request, res: Response) => {
    res.status(200).json({ status: "ok" });
  });

  // Opciones avanzadas y visuales para Swagger
  const swaggerOptions = {
    customSiteTitle: "Inventory App - Documentación API",
    customCss: `
      .swagger-ui .topbar { background-color: #0f172a; }
      .swagger-ui .info h1 { color: #1e293b; font-family: sans-serif; }
    `,
    swaggerOptions: {
      filter: true,                 
      displayRequestDuration: true, 
      persistAuthorization: true,   
    },
  };
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument, swaggerOptions));
  
  app.use("/api", apiRoutes);

  app.use((_req: Request, res: Response) => {
    res.status(404).json({ message: "Recurso no encontrado" });
  });

  app.use(errorHandler);

  return app;
}