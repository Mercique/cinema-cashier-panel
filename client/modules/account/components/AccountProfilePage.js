import { LOGIN } from "../../../js/constants.js";
import { escapeHtml } from "../../../js/escapeHtml.js";

export function AccountProfilePage({ user }) {
  return `
    <main class="account-page">
      <h1 class="account-title">${LOGIN.title}</h1>
      <dl class="account-details">
        <div class="account-field">
          <dt class="account-label">${LOGIN.username}</dt>
          <dd class="account-value">${escapeHtml(user.username)}</dd>
        </div>
        <div class="account-field">
          <dt class="account-label">Роль</dt>
          <dd class="account-value">${escapeHtml(user.role)}</dd>
        </div>
      </dl>
    </main>
  `;
}
