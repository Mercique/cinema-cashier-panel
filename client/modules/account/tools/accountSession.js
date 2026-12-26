import { LOGIN } from "../../../js/constants.js";
import { accountLogout } from "./accountLogout.js";

export function accountSession() {
  try {
    return JSON.parse(sessionStorage.getItem(LOGIN.key));
  } catch {
    accountLogout();
  }
  return null;
}
