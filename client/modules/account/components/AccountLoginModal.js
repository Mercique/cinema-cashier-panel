import { LOGIN } from "../../../js/constants.js";
import { AccountUserIcon } from "./AccountUserIcon.js";

export function AccountLoginModal() {
  return `
    <dialog id="login-modal" class="modal">
      <form class="login-form" method="dialog" novalidate>
        <div class="modal-heading">
          <h2 class="login-title">
            ${AccountUserIcon()}
            ${LOGIN.title}
          </h2>
          <button type="button" class="close-button" title="${LOGIN.close}">×</button>
        </div>
        <label class="login-field">
          ${LOGIN.username}
          <input
            class="login-username"
            name="username"
            type="text"
            autocomplete="username"
            required
            autofocus
          >
        </label>
        <label class="login-field">
          ${LOGIN.password}
          <input
            class="login-password"
            name="password"
            type="password"
            autocomplete="current-password"
            required
          >
        </label>
        <p class="login-error" hidden></p>
        <button class="primary-button" type="submit">${LOGIN.button}</button>
      </form>
    </dialog>
  `;
}
