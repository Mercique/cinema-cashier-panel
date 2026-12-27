import path from "node:path";
import express from "express";
import { compileAsync } from "sass";
import { FILMS_PATH, ACCOUNT_PATH } from "../client/js/routes.js";
import { listMovies, showMovie } from "./api/movies.js";
import { listHalls, listSessions, listBookings, changeSession } from "./api/schedule.js";
import { changeBooking } from "./api/bookings.js";
import { getMovieById } from "./sqlRequests/moviesRequests.js";
import { login } from "./api/account.js";
import { DEFAULT_PORT, API_PATH, MOVIES_PATH, ERRORS } from "./constants/index.js";

const port = Number(process.env.PORT || DEFAULT_PORT);

const app = express();
const clientDir = path.join(import.meta.dirname, "../client");
const publicDir = path.join(clientDir, "public");
const homePage = path.join(publicDir, "index.html");

function isDatabaseUnavailable(error) {
  return [
    "ECONNREFUSED", "ECONNRESET", "ETIMEDOUT", "EPIPE", "ENOTFOUND",
    "EAI_AGAIN", "EHOSTUNREACH", "ENETUNREACH", "PROTOCOL_CONNECTION_LOST",
    "ER_CON_COUNT_ERROR", "ER_SERVER_SHUTDOWN",
  ].includes(error.code);
}

app.get(MOVIES_PATH, listMovies);
app.get(MOVIES_PATH + "/:id", showMovie);
app.get(API_PATH + "/halls", listHalls);
app.get(API_PATH + "/sessions", listSessions);
app.get(API_PATH + "/sessions/:id/bookings", listBookings);
app.post(API_PATH + "/sessions/:id/bookings", express.json(), changeBooking);
app.put(API_PATH + "/sessions/:id/bookings/:bookingId", express.json(), changeBooking);
app.delete(API_PATH + "/sessions/:id/bookings/:bookingId", changeBooking);
app.post(API_PATH + "/sessions", express.json(), changeSession);
app.put(API_PATH + "/sessions/:id", express.json(), changeSession);
app.delete(API_PATH + "/sessions/:id", changeSession);
app.post(API_PATH + ACCOUNT_PATH, express.json(), login);
app.use(API_PATH, (req, res) => {
  res.status(404).json({ 
    status:  404, 
    code:    "NOT_FOUND", 
    message: ERRORS.route, 
    fields:  [] 
  });
});

app.use(API_PATH, (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }
  if (isDatabaseUnavailable(error)) {
    return res.status(503).json({
      status:  503, 
      code:    "DATABASE_UNAVAILABLE", 
      message: ERRORS.database, 
      fields:  [],
    });
  }
  const status = error.status || 500;
  const invalidRequest = status < 500;
  res.status(status).json({
    status,
    code:    invalidRequest ? "INVALID_REQUEST" : "SERVER_ERROR",
    message: invalidRequest ? "Некорректный запрос." : "Ошибка сервера. Попробуйте позже.",
    fields:  [],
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
app.get(FILMS_PATH + "/:id", async (req, res) => {
  const { id } = req.params;
  const movie = await getMovieById(id);
  res.status(movie ? 200 : 404).sendFile(homePage);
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
  if (isDatabaseUnavailable(error)) {
    return res.status(503).type("text").send(ERRORS.database);
  }
  console.error(error);
  res.status(error.status || 500).type("text").send(ERRORS.file);
});

const server = app.listen(port, (error) => {
  if (error) {
    console.error(error.code === "EADDRINUSE" ? "Порт " + port + " уже занят" : error.message);
    process.exitCode = 1;
    return;
  }
  console.log("Сервер запущен на http://localhost:" + port);
});

function shutdown() {
  server.close();
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
