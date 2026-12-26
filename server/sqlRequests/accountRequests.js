import { executeQuery, readSql } from "../database/database.js";

const loginQuery = readSql("get_user_by_credentials.sql");

export async function getUserByCredentials(username, password) {
  const users = await executeQuery(loginQuery, [username, password, username, password]);
  return users.length === 1 ? users[0] : null;
}
