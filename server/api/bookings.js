import { writeBooking, TICKET_LIMIT } from "../sqlRequests/bookingRequests.js";

const errors = {
  BUSY: [503, "Расписание обновляется. Повторите попытку."],
  NOT_FOUND: [404, "Сеанс уже удалён. Обновите расписание."],
  TICKET_LIMIT: [409, `На одно ФИО можно забронировать не более ${TICKET_LIMIT} билетов на сеанс.`],
  HALL_CAPACITY: [409, "На выбранном сеансе недостаточно свободных мест."],
};

function validId(value) {
  return typeof value === "string" && /^[1-9]\d{0,9}$/.test(value) && Number(value) <= 2147483647;
}

export async function changeBooking(req, res) {
  const { id, bookingId } = req.params;
  function fail(status, code, message) {
    return res.status(status).json({ status, code, message, fields: [] });
  }

  if (!validId(id) || (bookingId !== undefined && !validId(bookingId))) {
    return fail(400, "INVALID_ID", "Проверьте ID сеанса и брони.");
  }

  let data;
  if (req.method !== "DELETE") {
    const body = req.body ?? {};
    const fullName = typeof body.fullName === "string" ? body.fullName.trim().replace(/\s+/g, " ") : "";
    const { ticketCount, sessionId = id } = body;
    if (!fullName || [...fullName].length > 255 || !Number.isInteger(ticketCount)
      || ticketCount < 1 || ticketCount > 2147483647 || Object.hasOwn(body, "id")
      || !validId(sessionId) || (!bookingId && sessionId !== id)) {
      return fail(400, "INVALID_BOOKING", "Проверьте ФИО, целое количество билетов и сеанс.");
    }
    data = { fullName, ticketCount, sessionId };
  }

  try {
    const result = await writeBooking(id, bookingId, data);
    if (result?.error) {
      return fail(errors[result.error][0], result.error, errors[result.error][1]);
    }
    if (!result) {
      return fail(409, "BOOKING_CONFLICT", "Проверьте, что бронь существует и выбран сеанс того же фильма.");
    }
    res.status(result.created ? 201 : 200).json({ id: result.id });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return fail(409, "DUPLICATE_BOOKING", "На этом сеансе уже есть бронь на такое ФИО.");
    }
    if (error.code === "ER_NO_REFERENCED_ROW_2") {
      return fail(404, "NOT_FOUND", "Сеанс уже удалён. Обновите расписание.");
    }
    if (error.code === "ER_WARN_DATA_OUT_OF_RANGE") {
      return fail(400, "INVALID_COUNT", "Слишком много билетов.");
    }
    throw error;
  }
}
