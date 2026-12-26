import { FILMS_PATH } from "../../../js/routes.js";
import { escapeHtml } from "../../../js/escapeHtml.js";
import { MOVIES } from "../constants/moviesConstants.js";
import { MoviesPoster } from "./MoviesPoster.js";
import { MovieSessions } from "./MovieSessions.js";

export function MoviesItem({ id, title, poster, format, genre, isActive, sessions }) {
  if (!isActive) {
    return `
      <article class="movie-card movie-card-inactive">
        ${MoviesPoster({ src: poster, title })}
        <div class="movie-caption">
          <h2 class="movie-card-title">${escapeHtml(title)}</h2>
          <p>${MOVIES.inactive}</p>
          ${MovieSessions(sessions)}
        </div>
      </article>
    `;
  }

  return `
    <a class="movie-card" href="${FILMS_PATH}/${encodeURIComponent(id)}">
      ${MoviesPoster({ src: poster, title })}
      <div class="movie-caption">
        <h2 class="movie-card-title">${escapeHtml(title)}</h2>
        <p class="movie-card-meta">
          <strong class="movie-format">${escapeHtml(format)}</strong>
          <span class="movie-genre">${escapeHtml(genre)}</span>
        </p>
        ${MovieSessions(sessions)}
      </div>
    </a>
  `;
}
