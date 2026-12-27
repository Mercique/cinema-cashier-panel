import { LOGIN } from "../../../js/constants.js";
import { accountLogin } from "./accountLogin.js";
import { accountLogout } from "./accountLogout.js";
import { accountDialog } from "../utils/accountDialog.js";

export function accountLoginSetup(user, onLogout) {
  const button = document.getElementById("login-button");
  const accountButton = document.getElementById("account-button");
  const logoutButton = document.getElementById("logout-button");
  const modal = document.getElementById("login-modal");

  const form = modal.querySelector(".login-form");
  const submit = form.querySelector(".primary-button");
  const error = form.querySelector(".login-error");
  const username = form.querySelector(".login-username");
  const password = form.querySelector(".login-password");
  const inputs = [username, password];
  const role = document.getElementById("user-role");

  function clearError() {
    error.hidden = true;
    error.textContent = "";
    for (const input of inputs) {
      input.classList.remove("is-invalid");
    }
  }

  role.hidden = !user;
  role.textContent = user?.role || "";
  button.hidden = Boolean(user);
  logoutButton.hidden = !user;
  accountButton.hidden = !user;

  accountDialog(button, modal);
  logoutButton.addEventListener("click", () => {
    accountLogout();
    onLogout();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    submit.disabled = true;
    clearError();
    try {
      await accountLogin(username.value, password.value);
    } catch (reason) {
      if (!modal.open) {
        return;
      }
      error.textContent = reason.status ? reason.message : LOGIN.unavailable;
      error.hidden = false;
      for (const input of inputs) {
        if (reason.fields?.includes(input.name)) {
          input.classList.add("is-invalid");
        }
      }
      if (reason.code === "INVALID_CREDENTIALS") {
        password.select();
      } else {
        form.querySelector(".is-invalid")?.focus();
      }
      return;
    } finally {
      submit.disabled = false;
    }

    location.reload();
  });

  form.addEventListener("input", clearError);
  modal.querySelector(".close-button").addEventListener("click", () => {
    modal.close();
  });

  modal.addEventListener("close", () => {
    form.reset();
    clearError();
    const target = user ? accountButton : button;
    target.focus({ preventScroll: true });
  });
}
