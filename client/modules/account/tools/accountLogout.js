import { LOGIN } from "../../../js/constants.js";

export function accountLogout() {
  sessionStorage.removeItem(LOGIN.key);
}
