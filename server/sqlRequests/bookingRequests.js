import { readSql } from "../database/database.js";
import { withScheduleLock } from "./scheduleRequests.js";

export const TICKET_LIMIT = 5;

const checkQuery = readSql("check_booking.sql");
const createQuery = readSql("create_booking.sql");
const updateQuery = readSql("update_booking.sql");
const deleteQuery = readSql("delete_booking.sql");

export function writeBooking(id, bookingId, data) {
  return withScheduleLock(async (db) => {
    if (!data) {
      const [result] = await db.execute(deleteQuery, [bookingId, id]);
      return result.affectedRows ? { id: bookingId } : null;
    }

    const { fullName, ticketCount, sessionId } = data;
    const [[check]] = await db.execute(checkQuery, [fullName, bookingId || 0, sessionId]);
    if (!check) {
      return { error: "NOT_FOUND" };
    }
    const previous = bookingId ? 0 : Number(check.personal);
    if (previous + ticketCount > TICKET_LIMIT) {
      return { error: "TICKET_LIMIT" };
    }
    if (Number(check.booked) + ticketCount > check.capacity) {
      return { error: "HALL_CAPACITY" };
    }
    if (!bookingId) {
      const [result] = await db.execute(createQuery, [id, fullName, ticketCount, ticketCount]);
      return { id: String(result.insertId), created: result.affectedRows === 1 };
    }

    const [result] = await db.execute(updateQuery, [sessionId, fullName, ticketCount, bookingId, id]);
    return result.affectedRows ? { id: bookingId } : null;
  });
}
