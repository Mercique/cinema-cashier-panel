import { readFileSync } from "node:fs";
import path from "node:path";
import { executeQuery } from "../database/database.js";

const sqlDir = path.join(import.meta.dirname, "../database/sql");
const internalQuery = readFileSync(path.join(sqlDir, "get_internal_user.sql"), "utf8");
const externalQuery = readFileSync(path.join(sqlDir, "get_external_user.sql"), "utf8");
const loginQuery = `${internalQuery}\nUNION ALL\n${externalQuery}\nLIMIT 2;`;

export async function getUserByCredentials(username, password) {
  const users = await executeQuery(loginQuery, [username, password, username, password]);
  return users.length === 1 ? users[0] : null;
}
