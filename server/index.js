import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { FILMS_PATH, ACCOUNT_PATH } from "../client/js/routes.js";
import { getHealth } from "./api/health.js";
import { movies } from "./api/movies.js";
import {
  DEFAULT_PORT, MAX_PORT, API_PATH, MOVIES_PATH, HOME_PAGE, FILES, ERRORS,
} from "./constants/index.js";

const envFile = path.join(import.meta.dirname, ".env");
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

const port = Number(process.env.PORT || DEFAULT_PORT);
if (!Number.isInteger(port) || port < 1 || port > MAX_PORT) {
  throw new Error(ERRORS.invalidPort);
}

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

const clientDir = path.join(import.meta.dirname, "../client");

const development = process.argv.includes("--dev");
let version = Date.now();
if (development) {
  process.on("message", () => { version = Date.now(); });
  process.on("disconnect", () => process.exit());
}

const server = createServer(async (req, res) => {
  const url = req.url.split("?")[0];
  const canRead = req.method === "GET" || req.method === "HEAD";

  if (development && url === "/__version") {
    return sendJson(res, 200, version);
  }

  if (url === API_PATH || url.startsWith(API_PATH + "/")) {
    if (canRead && (url === MOVIES_PATH || url === MOVIES_PATH + "/")) {
      return sendJson(res, 200, movies);
    }

    const health = getHealth(url);
    if (canRead && health) {
      return sendJson(res, 200, health);
    }

    return sendJson(res, 404, { success: false, message: ERRORS.route });
  }

  const filmId = url.split("/")[2];
  const filmPath = FILMS_PATH + "/" + filmId;
  const isFilm = (url === filmPath || url === filmPath + "/") && movies.some(({ id }) => id === filmId);
  const isAccount = url === ACCOUNT_PATH || url === ACCOUNT_PATH + "/";
  const isPage = isFilm || url === "/" || isAccount;
  const notFound = !isPage && !Object.hasOwn(FILES, url);
  const wantsPage = req.headers.accept?.includes("text/html") || !path.extname(url);
  if (!canRead || (notFound && !wantsPage)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end(ERRORS.page);
  }

  const file = isPage || notFound ? HOME_PAGE : url;
  try {
    let content = await readFile(path.join(clientDir, file));
    if (development && file === HOME_PAGE) {
      const reload = `<script>
        setInterval(async () => {
          try {
            const response = await fetch("/__version", { cache: "no-store" });
            if (response.ok && await response.json() !== ${version}) {
              location.reload();
            }
          } catch {
            // При перезапуске сервер может не ответить, просто пробую ещё раз
          }
        }, 700);
      </script>`;
      content = content.toString().replace("</body>", reload + "</body>");
    }
    res.writeHead(notFound ? 404 : 200, { "Content-Type": FILES[file] + "; charset=utf-8" });
    res.end(content);
  } catch (error) {
    console.error(error);
    sendJson(res, 500, { success: false, message: ERRORS.file });
  }
});

server.on("error", (error) => {
  console.error(error.code === "EADDRINUSE" ? `Порт ${port} уже занят` : error.message);
  process.exitCode = 1;
});

server.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});
