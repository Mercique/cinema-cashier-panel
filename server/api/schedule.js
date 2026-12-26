import { getHalls, getSessions, getBookings, writeSession, BREAK_MINUTES } from "../sqlRequests/scheduleRequests.js";

export async function listHalls(req, res) {
  res.json(await getHalls());
}

export async function listSessions(req, res) {
  res.json(await getSessions());
}

export async function listBookings(req, res) {
  const { id } = req.params;
  if (!/^[1-9]\d{0,9}$/.test(id) || Number(id) > 2147483647) {
    return res.status(400).json({ status: 400, code: "INVALID_ID", message: "Некорректный ID сеанса.", fields: [] });
  }
  res.set("Cache-Control", "no-store");
  res.json(await getBookings(id));
}

const errors = {
  INVALID_SESSION: [400, "Проверьте фильм, зал, дату и время сеанса."],
  INVALID_MOVIE: [400, "Выберите фильм в прокате с указанной длительностью."],
  INVALID_HALL: [400, "Выберите существующий зал."],
  HALL_CAPACITY: [409, "В выбранном зале меньше мест, чем уже забронировано на сеанс."],
  NOT_FOUND: [404, "Сеанс уже удалён. Обновите расписание."],
  SESSION_CONFLICT: [409, `Зал занят. Между сеансами нужно оставить минимум ${BREAK_MINUTES} мин.`],
  LINKED_SESSION: [409, "Изменение невозможно. С сеансом связаны другие записи."],
  BUSY: [503, "Расписание обновляется. Повторите попытку."],
};

function isValidStart(value) {
  if (typeof value !== "string" || value.length !== 19 || value.startsWith("0")) {
    return false;
  }
  const date = new Date(value + "Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 19) === value;
}

function isValidSession(data) {
  return data?.movieId != null
    && data.hallId != null
    && isValidStart(data.startsAt)
    && !Object.hasOwn(data, "id");
}

export async function changeSession(req, res) {
  function fail(code) {
    const [status, message] = errors[code];
    return res.status(status).json({ status, code, message, fields: [] });
  }

  const { id } = req.params;
  const data = req.method === "DELETE" ? null : req.body;
  if (req.method !== "DELETE" && !isValidSession(data)) {
    return fail("INVALID_SESSION");
  }

  try {
    const result = await writeSession(id, data);
    if (result.error) {
      return fail(result.error);
    }
    res.status(id ? 200 : 201).json(result);
  } catch (error) {
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      return fail("LINKED_SESSION");
    }
    throw error;
  }
}
