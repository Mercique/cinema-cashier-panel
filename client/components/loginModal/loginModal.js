import { LOGIN } from "../../js/constants.js";
import { accountIcon } from "./accountIcon.js";

export function loginModal() {
  return `
    <dialog id="login-modal" aria-labelledby="login-title">
      <form method="dialog">
        <div class="login-heading">
          <h2 id="login-title">${accountIcon} ${LOGIN.title}</h2>
          <button type="button" class="close-button" aria-label="${LOGIN.close}">×</button>
        </div>
        <label>
          ${LOGIN.username}
          <input type="text" autocomplete="username" autofocus>
        </label>
        <label>
          ${LOGIN.password}
          <input type="password" autocomplete="current-password">
        </label>
        <button class="primary-button" type="submit" disabled>${LOGIN.button}</button>
        <p>${LOGIN.notice}</p>
      </form>
    </dialog>
  `;
}

export function setupLoginModal() {
  const button = document.getElementById("login-button");
  const modal = document.getElementById("login-modal");

  button.addEventListener("click", () => modal.showModal());
  modal.querySelector(".close-button").addEventListener("click", () => modal.close());

  // Форма занимает всё окно, поэтому клик по dialog считаю кликом по фону
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });

  modal.addEventListener("close", () => {
    modal.querySelector("form").reset();
    button.focus({ preventScroll: true });
  });
}
