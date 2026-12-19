import { LOGIN } from "../../../js/constants.js";

export function accountPage(user) {
  return `
    <main class="account-page">
      <h1>${LOGIN.title}</h1>
      <dl>
        <div>
          <dt>${LOGIN.username}</dt>
          <dd>${user.username}</dd>
        </div>
        <div>
          <dt>Роль</dt>
          <dd>${user.role}</dd>
        </div>
      </dl>
    </main>
  `;
}
