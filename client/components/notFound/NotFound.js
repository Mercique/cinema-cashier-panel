import { PAGE } from "../../js/constants.js";

export function NotFound() {
  return `
    <main class="not-found">
      <h1 class="not-found-title">
        <span class="not-found-code">404</span>
        ${PAGE.notFound}
      </h1>
    </main>
  `;
}
