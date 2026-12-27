import { escapeHtml } from "../../../js/escapeHtml.js";

export function MovieSessions(sessions = []) {
  if (sessions === null) return "<p>Не удалось загрузить сеансы.</p>";
  if (!sessions.length) return "";

  const rows = sessions.map(({ startsAt, hallName }) => {
    const [date, time] = startsAt.split("T");
    const label = `${date.split("-").reverse().join(".")} · ${time.slice(0, 5)}`;
    return `
      <li>
        <time datetime="${escapeHtml(startsAt)}">${escapeHtml(label)}</time>
        <span>${escapeHtml(hallName)} зал</span>
      </li>
    `;
  });
  return `
    <div class="movie-sessions">
      <strong>Сеансы</strong>
      <ul>${rows.join("")}</ul>
    </div>
  `;
}
