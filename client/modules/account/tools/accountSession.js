import { LOGIN } from "../../../js/constants.js";
import { accountLogout } from "./accountLogout.js";

export function accountSession() {
  try {
    const user = JSON.parse(sessionStorage.getItem(LOGIN.key));
    if (typeof user?.username === "string" && typeof user.role === "string") {
      return user;
    }
  } catch {
    accountLogout();
  }
  return null;
}
