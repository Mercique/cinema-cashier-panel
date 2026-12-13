import path from "node:path";
import { existsSync } from "node:fs";

const envFile = path.join(import.meta.dirname, ".env");
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

const { default: app } = await import("./src/server.js");
const port = Number(process.env.PORT || 3000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT должен быть целым числом от 1 до 65535");
}

app.listen(port, (error) => {
  if (error) {
    console.error(error.code === "EADDRINUSE" ? `Порт ${port} уже занят` : error.message);
    process.exitCode = 1;
    return;
  }
  console.log(`Сервер запущен на http://localhost:${port}`);
});
