import "dotenv/config";
import "reflect-metadata";
import { AppDataSource } from "./data-source";
import { createApp } from "./app";

const PORT = Number(process.env.PORT ?? 3000);

async function bootstrap(): Promise<void> {
  try {
    await AppDataSource.initialize();
    console.log("Conexion a la base de datos establecida");

    const app = createApp();

    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
      console.log(`Documentacion Swagger en http://localhost:${PORT}/api/docs`);
    });
  } catch (error) {
    console.error("Error al iniciar la aplicacion:", error);
    process.exit(1);
  }
}

bootstrap();
