import { executeQuery, readSql, withConnection } from "../database/database.js";

export const BREAK_MINUTES = 15;

const hallsQuery = readSql("get_halls.sql");
const sessionsQuery = readSql("get_sessions.sql");
const bookingsQuery = readSql("get_bookings.sql");
const lockQuery = readSql("lock_schedule.sql");
const checkQuery = readSql("check_session.sql");
const conflictQuery = readSql("get_session_conflict.sql");
const createQuery = readSql("create_session.sql");
const updateQuery = readSql("update_session.sql");
const deleteQuery = readSql("delete_session.sql");

export function getHalls() {
  return executeQuery(hallsQuery);
}

export function getSessions() {
  return executeQuery(sessionsQuery);
}

export function getBookings(sessionId) {
  return executeQuery(bookingsQuery, [sessionId]);
}

async function checkSession(db, id, { movieId, hallId, startsAt }) {
  const [[check]] = await db.execute(checkQuery, [id ?? null, movieId, hallId, id ?? null]);
  if (id && !check.sessionExists) {
    return "NOT_FOUND";
  }
  if (!check.durationMin || check.durationMin < 0) {
    return "INVALID_MOVIE";
  }
  if (check.capacity == null) {
    return "INVALID_HALL";
  }
  if (Number(check.booked) > check.capacity) {
    return "HALL_CAPACITY";
  }

  const durationSeconds = (check.durationMin + BREAK_MINUTES) * 60;
  const [conflicts] = await db.execute(conflictQuery, [
    hallId, id ?? 0, startsAt, durationSeconds, startsAt, BREAK_MINUTES,
  ]);
  return conflicts.length ? "SESSION_CONFLICT" : null;
}

export function withScheduleLock(action) {
  return withConnection(async (db) => {
    // Блокировка действует до закрытия соединения и защищает проверку от параллельной записи.
    const [[lock]] = await db.execute(lockQuery);
    if (!lock.acquired) {
      return { error: "BUSY" };
    }
    return action(db);
  });
}

export function writeSession(id, data) {
  return withScheduleLock(async (db) => {
    if (!data) {
      const [result] = await db.execute(deleteQuery, [id]);
      return result.affectedRows ? { id } : { error: "NOT_FOUND" };
    }

    const error = await checkSession(db, id, data);
    if (error) {
      return { error };
    }

    const { movieId, hallId, startsAt } = data;
    const values = [movieId, hallId, startsAt.slice(0, 10), startsAt.slice(11)];
    if (id) {
      await db.execute(updateQuery, [...values, id]);
      return { id };
    }

    const [result] = await db.execute(createQuery, values);
    return { id: String(result.insertId) };
  });
}
