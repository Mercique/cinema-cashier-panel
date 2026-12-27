import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { createConnection } from "mysql2/promise";

const envFile = path.join(import.meta.dirname, "../../.env");
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

const settings = {
  host:            process.env.DB_HOST,
  port:            process.env.DB_PORT,
  user:            process.env.DB_USER,
  password:        process.env.DB_PASSWORD,
  database:        process.env.DB_NAME,
  serverPublicKey: process.env.DB_SERVER_PUBLIC_KEY,
  charset:         "utf8mb4",
};

export function readSql(filename) {
  return readFileSync(path.join(import.meta.dirname, "sql", filename), "utf8");
}

export function isValidId(id) {
  return (typeof id === "string" || typeof id === "number") &&
    /^[1-9]\d*$/.test(id) && Number.isSafeInteger(Number(id));
}

export async function withConnection(action) {
  const connection = await createConnection(settings);
  try {
    return await action(connection);
  } finally {
    await connection.end();
  }
}

export function executeQuery(sql, params = []) {
  return withConnection(async (connection) => {
    const [rows] = await connection.execute(sql, params);
    return rows;
  });
}
