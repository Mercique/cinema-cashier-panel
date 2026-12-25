import { existsSync } from "node:fs";
import path from "node:path";
import express from "express";
import { compileAsync } from "sass";
import { FILMS_PATH, ACCOUNT_PATH } from "../client/js/routes.js";
import { movies } from "./api/movies.js";
import { login } from "./api/account.js";
import { DEFAULT_PORT, MAX_PORT, API_PATH, MOVIES_PATH, ERRORS } from "./constants/index.js";

const envFile = path.join(import.meta.dirname, ".env");
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

const port = Number(process.env.PORT || DEFAULT_PORT);
if (!Number.isInteger(port) || port < 1 || port > MAX_PORT) {
  throw new Error(ERRORS.invalidPort);
}

const app = express();
const clientDir = path.join(import.meta.dirname, "../client");
const publicDir = path.join(clientDir, "public");
const homePage = path.join(publicDir, "index.html");

app.get(MOVIES_PATH, (req, res) => {
  return res.json(movies);
});
app.post(API_PATH + ACCOUNT_PATH, express.json(), login);
app.use(API_PATH, (req, res) => {
  res.status(404).json({ status: 404, code: "NOT_FOUND", message: ERRORS.route, fields: [] });
});

app.use(API_PATH, (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }
  const status = error.status || 500;
  const invalidRequest = status < 500;
  res.status(status).json({
    status,
    code: invalidRequest ? "INVALID_REQUEST" : "SERVER_ERROR",
    message: invalidRequest ? "Некорректный запрос." : "Ошибка сервера. Попробуйте позже.",
    fields: [],
  });
});

app.use(express.static(publicDir, { redirect: false }));

app.get(
  ["/js/*file.js", "/components/*file.js", "/modules/*file.js"],
  express.static(clientDir)
);

app.get("/style.css", async (req, res) => {
  const { css } = await compileAsync(path.join(clientDir, "styles/style.scss"));
  res.type("css").send(css);
});

app.get(ACCOUNT_PATH, (req, res) => {
  return res.sendFile(homePage);
});
app.get(FILMS_PATH + "/:id", (req, res) => {
  const exists = movies.some(({ id }) => {
    return id === req.params.id;
  });
  res.status(exists ? 200 : 404).sendFile(homePage);
});

app.use((req, res) => {
  const wantsPage = req.headers.accept?.includes("text/html") || !path.extname(req.path);
  if ((req.method === "GET" || req.method === "HEAD") && wantsPage) {
    return res.status(404).sendFile(homePage);
  }
  res.status(404).type("text").send(ERRORS.page);
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }
  console.error(error);
  res.status(error.status || 500).type("text").send(ERRORS.file);
});

app.listen(port, (error) => {
  if (error) {
    console.error(error.code === "EADDRINUSE" ? "Порт " + port + " уже занят" : error.message);
    process.exitCode = 1;
    return;
  }
  console.log("Сервер запущен на http://localhost:" + port);
});
