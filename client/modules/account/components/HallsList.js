import { escapeHtml } from "../../../js/escapeHtml.js";

function hallItem(hall) {
  return `<li>${escapeHtml(hall.name)} · Мест: ${escapeHtml(hall.capacity)}</li>`;
}

export function HallsList(halls) {
  return halls.length ? `<ul>${halls.map(hallItem).join("")}</ul>` : "Залов нет.";
}
