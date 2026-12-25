import { request } from "../../../js/api.js";
import { LOGIN } from "../../../js/constants.js";
import { ACCOUNT_PATH } from "../../../js/routes.js";

export async function accountLogin(username, password) {
  const user = await request("POST", "/api" + ACCOUNT_PATH, { username, password });
  sessionStorage.setItem(LOGIN.key, JSON.stringify(user));
  return user;
}
