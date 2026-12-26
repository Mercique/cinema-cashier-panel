export const DEFAULT_PORT = 3000;
export const MAX_PORT = 65535;
export const API_PATH = "/api";
export const MOVIES_PATH = API_PATH + "/movies";

export const ERRORS = {
  invalidPort: "PORT должен быть целым числом от 1 до " + MAX_PORT,
  invalidMovieId: "Некорректный идентификатор фильма.",
  movieNotFound: "Фильм не найден.",
  database: "База данных временно недоступна.",
  route: "Маршрут не найден",
  page: "Страница не найдена",
  file: "Не удалось прочитать файл",
};
