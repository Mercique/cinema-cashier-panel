import { escapeHtml } from "../../../js/escapeHtml.js";
import { formatDuration } from "../utils/formatDuration.js";

function sessionItem(session) {
  const [date, time] = session.startsAt.split("T");
  const day = date.split("-").reverse().join(".");
  return `
    <li data-id="${escapeHtml(session.id)}">
      <time datetime="${escapeHtml(session.startsAt)}">${escapeHtml(day)} ${escapeHtml(time.slice(0, 5))}</time>
      <strong>${escapeHtml(session.movieTitle)}</strong>
      <span>${formatDuration(session.durationMin)}</span>
      <span>Зал «${escapeHtml(session.hallName)}»</span>
      <div class="session-actions">
        <button data-edit aria-label="Изменить сеанс" title="Изменить сеанс">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l4 4M3 21l5-1L21 7a2.83 2.83 0 0 0-4-4L4 16z"/>
          </svg>
        </button>
        <button data-delete aria-label="Удалить сеанс" title="Удалить сеанс">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>
          </svg>
        </button>
      </div>
      <p role="alert" data-session-error></p>
      <details data-bookings>
        <summary>Брони</summary>
        <button class="primary-button" data-new-booking aria-label="Добавить бронь" title="Добавить бронь">
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
          </svg>
        </button>
        <div aria-live="polite"></div>
      </details>
    </li>
  `;
}

export function SessionsList(sessions) {
  return sessions.length ? `<ul>${sessions.map(sessionItem).join("")}</ul>` : "Сеансов нет.";
}
