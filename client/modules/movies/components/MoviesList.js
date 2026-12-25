import { MOVIES } from "../constants/moviesConstants.js";
import { MoviesItem } from "./MoviesItem.js";
import { MoviesStatus } from "./MoviesStatus.js";

export function MoviesList({ films = [], status }) {
  if (!films.length) {
    return `
      <section class="movies">
        <h1 class="movies-title">${MOVIES.title}</h1>
        ${MoviesStatus({ status: status ?? MOVIES.empty })}
      </section>
    `;
  }

  return `
    <section class="movies">
      <div class="movies-heading">
        <h1 class="movies-title">${MOVIES.title}</h1>
        <div class="movies-search-field">
          <svg class="movies-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle class="movies-search-lens" cx="10.5" cy="10.5" r="7"/>
            <path class="movies-search-handle" d="M15.5 15.5 21 21"/>
          </svg>
          <input
            class="movies-search"
            name="moviesSearch"
            type="search"
            placeholder="${MOVIES.search}"
          >
        </div>
      </div>
      <p class="movies-status" hidden>${MOVIES.noMatches}</p>
      <div class="movies-grid">
        ${films.map(MoviesItem).join("")}
      </div>
    </section>
  `;
}
