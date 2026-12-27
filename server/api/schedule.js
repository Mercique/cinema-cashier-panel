import { getHalls, getSessions, getBookings, writeSession, BREAK_MINUTES } from "../sqlRequests/scheduleRequests.js";

export async function listHalls(req, res) {
  res.json(await getHalls());
}

export async function listSessions(req, res) {
  res.json(await getSessions());
}

export async function listBookings(req, res) {
  const { id } = req.params;
  res.set("Cache-Control", "no-store");
  res.json(await getBookings(id));
}

const errors = {
  INVALID_SESSION:  [400, "Проверьте фильм, зал, дату и время сеанса."],
  INVALID_MOVIE:    [400, "Выберите фильм в прокате с указанной длительностью."],
  INVALID_HALL:     [400, "Выберите существующий зал."],
  HALL_CAPACITY:    [409, "В выбранном зале меньше мест, чем уже забронировано на сеанс."],
  NOT_FOUND:        [404, "Сеанс уже удалён. Обновите расписание."],
  SESSION_CONFLICT: [409, `Зал занят. Между сеансами нужно оставить минимум ${BREAK_MINUTES} мин.`],
  LINKED_SESSION:   [409, "Изменение невозможно. С сеансом связаны другие записи."],
  BUSY:             [503, "Расписание обновляется. Повторите попытку."],
};

export async function changeSession(req, res) {
  function failure(code) {
    const [status, message] = errors[code];
    return res.status(status).json({ status, code, message, fields: [] });
  }

  const { id } = req.params;
  const data = req.method === "DELETE" ? null : req.body || {};

  try {
    const result = await writeSession(id, data);
    if (result.error) {
      return failure(result.error);
    }
    res.status(id ? 200 : 201).json(result);
  } catch (error) {
    if (error.code === "ER_TRUNCATED_WRONG_VALUE" || error.errno === 1292) {
      return failure("INVALID_SESSION");
    }
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      return failure("LINKED_SESSION");
    }
    throw error;
  }
}
