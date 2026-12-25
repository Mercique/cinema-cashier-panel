import { escapeHtml } from "../../js/escapeHtml.js";

export function Breadcrumbs({ title }) {
  return `
    <nav class="breadcrumbs">
      <a class="breadcrumb-home" href="/">Главная</a>
      <span class="breadcrumb-separator">/</span>
      <span class="breadcrumb-current">${escapeHtml(title)}</span>
    </nav>
  `;
}
