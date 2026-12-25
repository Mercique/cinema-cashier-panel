import { PAGE } from "../../js/constants.js";

export function notFound() {
  return `
    <main class="not-found">
      <h1><span>404</span>${PAGE.notFound}</h1>
    </main>
  `;
}
