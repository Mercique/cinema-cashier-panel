import { existsSync } from "node:fs";
import path from "node:path";
import { createPool } from "mysql2/promise";
import { MAX_PORT } from "../constants/index.js";

const envFile = path.join(import.meta.dirname, "../.env");
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

for (const key of ["DB_HOST", "DB_PORT", "DB_USER", "DB_PASSWORD", "DB_NAME"]) {
  if (!process.env[key]?.trim()) {
    throw new Error("Не задана переменная окружения " + key);
  }
}

const port = Number(process.env.DB_PORT);
if (!Number.isInteger(port) || port < 1 || port > MAX_PORT) {
  throw new Error("DB_PORT должен быть целым числом от 1 до " + MAX_PORT);
}

export const pool = createPool({
  host: process.env.DB_HOST,
  port,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  serverPublicKey: process.env.DB_SERVER_PUBLIC_KEY,
  charset: "utf8mb4",
  connectionLimit: 10,
});
