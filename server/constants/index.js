export const DEFAULT_PORT = 3000;
export const MAX_PORT = 65535;
export const API_PATH = "/api";
export const HEALTH_PATH = "/api/health";
export const HOME_PAGE = "/index.html";

// Браузеру доступны только файлы из этого списка.
export const FILES = {
  [HOME_PAGE]: "text/html",
  "/style.css": "text/css",
  "/js/index.js": "text/javascript",
  "/js/constants.js": "text/javascript",
  "/components/header/header.js": "text/javascript",
  "/modules/account/index.js": "text/javascript",
  "/modules/account/components/accountPage.js": "text/javascript",
  "/modules/account/components/loginModal.js": "text/javascript",
  "/modules/account/components/accountIcon.js": "text/javascript",
  "/modules/account/tools/session.js": "text/javascript",
  "/modules/account/utils/dialog.js": "text/javascript",
  "/components/main/main.js": "text/javascript",
  "/components/notFound/notFound.js": "text/javascript",
  "/components/footer/footer.js": "text/javascript",
  "/components/serverStatus/serverStatus.js": "text/javascript",
  "/assets/logo.svg": "image/svg+xml",
};

export const HEALTH_RESPONSE = { status: "ok", message: "Сервер работает!" };

export const ERRORS = {
  invalidPort: `PORT должен быть целым числом от 1 до ${MAX_PORT}`,
  route: "Маршрут не найден",
  page: "Страница не найдена",
  file: "Не удалось прочитать файл",
};
