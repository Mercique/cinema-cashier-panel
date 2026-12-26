import { escapeHtml } from "../../../js/escapeHtml.js";
import { MoviesPoster } from "./MoviesPoster.js";
import { MoviesStatus } from "./MoviesStatus.js";
import { MovieSessions } from "./MovieSessions.js";

export function MoviesDetailsPage({ movie, status }) {
  if (!movie) {
    return `
      <main class="movie-status-page">
        ${MoviesStatus({ status })}
      </main>
    `;
  }

  const meta = [
    movie.yearCreated,
    movie.country,
    movie.format,
    movie.genre,
    movie.durationMin ? `${movie.durationMin} мин` : null,
  ].filter(Boolean).join(" · ");

  return `
    <main class="movie-details">
      ${MoviesPoster({ src: movie.poster, title: movie.title })}
      <div class="movie-info">
        <h1 class="movie-title">${escapeHtml(movie.title)}</h1>
        ${meta ? `<p class="movie-meta">${escapeHtml(meta)}</p>` : ""}
        ${movie.producer ? `<div><strong>Продюсер</strong> ${escapeHtml(movie.producer)}</div>` : ""}
        ${movie.studio ? `<div><strong>Студия</strong> ${escapeHtml(movie.studio)}</div>` : ""}
        <p class="movie-description">${escapeHtml(movie.description)}</p>
        ${MovieSessions(movie.sessions)}
      </div>
    </main>
  `;
}
