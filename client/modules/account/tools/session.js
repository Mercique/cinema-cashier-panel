import { LOGIN, MOCK_USERS } from "../../../js/constants.js";

export function currentUser() {
  const username = sessionStorage.getItem(LOGIN.key);
  return MOCK_USERS.find((user) => user.username === username);
}

export function login(username, password) {
  const user = MOCK_USERS.find((account) =>
    account.username === username.trim() && account.password === password
  );
  if (user) sessionStorage.setItem(LOGIN.key, user.username);
  return user;
}

export function logout() {
  sessionStorage.removeItem(LOGIN.key);
}
