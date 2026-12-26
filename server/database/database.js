import { existsSync } from "node:fs";
import path from "node:path";
import { createConnection } from "mysql2/promise";

const envFile = path.join(import.meta.dirname, "../.env");
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

const settings = {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  serverPublicKey: process.env.DB_SERVER_PUBLIC_KEY,
  charset: "utf8mb4",
};

export async function executeQuery(sql, params = []) {
  const connection = await createConnection(settings);
  try {
    const [rows] = await connection.execute(sql, params);
    return rows;
  } finally {
    await connection.end();
  }
}
