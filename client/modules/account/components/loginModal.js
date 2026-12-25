import { LOGIN } from "../../../js/constants.js";
import { currentUser, login, logout } from "../tools/session.js";
import { bindDialog } from "../utils/dialog.js";
import { accountIcon } from "./accountIcon.js";

export function loginModal() {
  return `
    <dialog id="login-modal" class="modal" aria-labelledby="login-title">
      <form method="dialog">
        <div class="modal-heading">
          <h2 id="login-title">${accountIcon} ${LOGIN.title}</h2>
          <button type="button" class="close-button" aria-label="${LOGIN.close}">×</button>
        </div>
        <label>
          ${LOGIN.username}
          <input name="username" type="text" autocomplete="username" required autofocus>
        </label>
        <label>
          ${LOGIN.password}
          <input name="password" type="password" autocomplete="current-password" required>
        </label>
        <p role="alert" hidden>${LOGIN.error}</p>
        <button class="primary-button" type="submit">${LOGIN.button}</button>
      </form>
    </dialog>
  `;
}

export function setupLoginModal(onLogout) {
  const button = document.getElementById("login-button");
  const accountButton = document.getElementById("account-button");
  const logoutButton = document.getElementById("logout-button");
  const modal = document.getElementById("login-modal");

  const form = modal.querySelector("form");
  const error = form.querySelector('[role="alert"]');
  const role = document.getElementById("user-role");
  let user = currentUser();

  function updateHeader() {
    role.hidden = !user;
    role.textContent = user?.role ?? "";
    button.hidden = Boolean(user);
    logoutButton.hidden = !user;
    accountButton.hidden = !user;
  }

  updateHeader();
  bindDialog(button, modal);
  logoutButton.addEventListener("click", () => {
    logout();
    if (onLogout) return onLogout();
    user = null;
    updateHeader();
    button.focus({ preventScroll: true });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const { username, password } = form.elements;
    user = login(username.value, password.value);
    if (!user) {
      error.hidden = false;
      password.select();
      return;
    }

    updateHeader();
    modal.close();
  });

  form.addEventListener("input", () => {
    error.hidden = true;
  });
  modal.querySelector(".close-button").addEventListener("click", () => modal.close());

  modal.addEventListener("close", () => {
    form.reset();
    error.hidden = true;
    const target = user ? accountButton : button;
    target.focus({ preventScroll: true });
  });
}
