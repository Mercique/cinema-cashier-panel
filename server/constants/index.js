import { movies } from "../api/movies.js";

export const DEFAULT_PORT = 3000;
export const MAX_PORT = 65535;
export const API_PATH = "/api";
export const HEALTH_PATH = "/api/health";
export const MOVIES_PATH = "/api/movies";
export const HOME_PAGE = "/index.html";

// Отдаю браузеру только файлы из этого списка
export const FILES = {
  [HOME_PAGE]: "text/html",
  "/style.css": "text/css",
  "/js/index.js": "text/javascript",
  "/js/constants.js": "text/javascript",
  "/js/routes.js": "text/javascript",
  "/components/header/header.js": "text/javascript",
  "/components/breadcrumbs/breadcrumbs.js": "text/javascript",
  "/modules/account/index.js": "text/javascript",
  "/modules/account/components/accountPage.js": "text/javascript",
  "/modules/account/components/loginModal.js": "text/javascript",
  "/modules/account/components/accountIcon.js": "text/javascript",
  "/modules/account/tools/session.js": "text/javascript",
  "/modules/account/utils/dialog.js": "text/javascript",
  "/components/main/main.js": "text/javascript",
  "/modules/movies/index.js": "text/javascript",
  "/modules/movies/constants/index.js": "text/javascript",
  "/modules/movies/components/movieCard.js": "text/javascript",
  "/modules/movies/components/moviePage.js": "text/javascript",
  "/modules/movies/utils/getMovies.js": "text/javascript",
  "/modules/movies/utils/setPoster.js": "text/javascript",
  ...Object.fromEntries(movies.map(({ poster }) => [poster, "image/jpeg"])),
  "/modules/movies/posters/placeholder.svg": "image/svg+xml",
  "/components/notFound/notFound.js": "text/javascript",
  "/components/footer/footer.js": "text/javascript",
  "/assets/logo.svg": "image/svg+xml",
};

export const HEALTH_RESPONSE = { status: "ok", message: "Сервер работает!" };

export const ERRORS = {
  invalidPort: `PORT должен быть целым числом от 1 до ${MAX_PORT}`,
  route: "Маршрут не найден",
  page: "Страница не найдена",
  file: "Не удалось прочитать файл",
};
