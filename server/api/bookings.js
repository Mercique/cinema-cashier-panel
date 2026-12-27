import { writeBooking, TICKET_LIMIT } from "../sqlRequests/bookingRequests.js";

const errors = {
  NOT_FOUND:     [404, "Сеанс уже удалён. Обновите расписание"],
  TICKET_LIMIT:  [409, `На одно ФИО можно забронировать не более ${TICKET_LIMIT} билетов на сеанс`],
  HALL_CAPACITY: [409, "На выбранном сеансе недостаточно свободных мест"],
};

export async function changeBooking(req, res) {
  const { id, bookingId } = req.params;

  function failure(status, code, message) {
    return res.status(status).json({ status, code, message, fields: [] });
  }

  let data;
  if (req.method !== "DELETE") {
    const { fullName, ticketCount, sessionId = id } = req.body ?? {};
    if (typeof fullName !== "string" || !fullName.trim()) {
      return failure(400, "INVALID_NAME", "Укажите ФИО зрителя!");
    }
    if (!Number.isInteger(ticketCount) || ticketCount < 1) {
      return failure(400, "INVALID_COUNT", "Введите целое число билетов больше нуля!");
    }
    data = {
      fullName:  fullName.trim().replace(/\s+/g, " "),
      ticketCount,
      sessionId: bookingId ? sessionId : id,
    };
  }

  try {
    const result = await writeBooking(id, bookingId, data);
    if (result?.error) {
      const [status, message] = errors[result.error];
      return failure(status, result.error, message);
    }
    if (!result) {
      return failure(409, "BOOKING_CONFLICT", "Проверьте, что бронь существует и выбран сеанс того же фильма");
    }
    res.status(result.created ? 201 : 200).json({ id: result.id });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return failure(409, "DUPLICATE_BOOKING", "На этом сеансе уже есть бронь на такое ФИО");
    }
    if (error.code === "ER_NO_REFERENCED_ROW_2") {
      return failure(404, "NOT_FOUND", "Сеанс уже удалён. Обновите расписание");
    }
    if (error.errno === 3819 || error.code === "ER_DATA_TOO_LONG") {
      return failure(400, "INVALID_BOOKING", "Проверьте ФИО и количество билетов");
    }
    if (error.code === "ER_WARN_DATA_OUT_OF_RANGE") {
      return failure(400, "INVALID_COUNT", "Слишком много билетов");
    }
    throw error;
  }
}
