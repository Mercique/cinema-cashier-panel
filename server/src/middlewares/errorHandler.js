import { HTTP_STATUS } from "../constants/httpStatus.js";

export default function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  const isHttpError =
    Number.isInteger(error.status) && error.status >= HTTP_STATUS.BAD_REQUEST && error.status < 600;
  const status = isHttpError ? error.status : HTTP_STATUS.INTERNAL_SERVER_ERROR;
  let message = "Ошибка запроса";

  if (error.type === "entity.parse.failed") {
    message = "Некорректный JSON";
  } else if (status >= HTTP_STATUS.INTERNAL_SERVER_ERROR) {
    console.error(error);
    message = "Внутренняя ошибка сервера";
  }

  res.status(status).json({ success: false, message });
}
