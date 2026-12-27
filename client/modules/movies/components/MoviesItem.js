import { FILMS_PATH } from "../../../js/routes.js";
import { escapeHtml } from "../../../js/escapeHtml.js";
import { MOVIES } from "../constants/moviesConstants.js";
import { MoviesPoster } from "./MoviesPoster.js";

export function MoviesItem({ id, title, poster, format, genre, isActive }) {
  if (!isActive) {
    return `
      <article class="movie-card movie-card-inactive">
        ${MoviesPoster({ src: poster, title })}
        <div class="movie-caption">
          <h2 class="movie-card-title">${escapeHtml(title)}</h2>
          <p>${MOVIES.inactive}</p>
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
      </div>
    </a>
  `;
}
