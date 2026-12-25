import { escapeHtml } from "../../../js/escapeHtml.js";
import { MoviesPoster } from "./MoviesPoster.js";
import { MoviesStatus } from "./MoviesStatus.js";

export function MoviesDetailsPage({ movie, status }) {
  if (!movie) {
    return `
      <main class="movie-status-page">
        ${MoviesStatus({ status })}
      </main>
    `;
  }

  return `
    <main class="movie-details">
      ${MoviesPoster({ src: movie.poster, title: movie.title })}
      <div class="movie-info">
        <h1 class="movie-title">${escapeHtml(movie.title)}</h1>
        <p class="movie-meta">${escapeHtml(movie.format)} · ${escapeHtml(movie.genre)}</p>
        <p class="movie-description">${escapeHtml(movie.description)}</p>
      </div>
    </main>
  `;
}
