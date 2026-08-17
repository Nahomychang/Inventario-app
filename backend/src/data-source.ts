import "reflect-metadata";
import { DataSource } from "typeorm";
import { Equipment } from "./entities/Equipment";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER ?? "postgres",
  password: process.env.DB_PASSWORD ?? "postgres",
  database: process.env.DB_NAME ?? "inventory_db",
  synchronize: true,
  logging: false,
  entities: [Equipment],
  migrations: [],
  subscribers: [],
});
