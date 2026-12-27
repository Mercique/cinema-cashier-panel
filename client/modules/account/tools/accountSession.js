import { LOGIN } from "../../../js/constants.js";
import { accountLogout } from "./accountLogout.js";

export function accountSession() {
  try {
    const user = JSON.parse(sessionStorage.getItem(LOGIN.key));
    if (user?.role === "Кассир" || user?.role === "Посетитель") {
      return user;
    }
    if (user) {
      accountLogout();
    }
  } catch {
    accountLogout();
  }
  return null;
}
