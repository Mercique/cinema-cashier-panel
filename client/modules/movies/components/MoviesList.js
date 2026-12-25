import { MOVIES } from "../constants/moviesConstants.js";
import { MoviesItem } from "./MoviesItem.js";

export function MoviesList({ films = [], status }) {
  return `
    <section class="movies">
      <h1 class="movies-title">${MOVIES.title}</h1>
      <p class="movies-status">${status ?? (films.length ? "" : MOVIES.empty)}</p>
      <div class="movies-grid">
        ${films.map(MoviesItem).join("")}
      </div>
    </section>
  `;
}
