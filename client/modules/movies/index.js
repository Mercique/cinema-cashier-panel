import { MOVIES } from "./constants/index.js";
import { movieCard } from "./components/movieCard.js";
import { getMovies } from "./utils/getMovies.js";

export function movies() {
  return `
    <section class="movies">
      <h1>${MOVIES.title}</h1>
      <p role="status">${MOVIES.loading}</p>
      <div class="movies-grid"></div>
    </section>
  `;
}

export async function loadMovies() {
  const status = document.querySelector(".movies [role=status]");
  const grid = document.querySelector(".movies-grid");
  try {
    const films = await getMovies();
    grid.replaceChildren(...films.map(movieCard));
    status.textContent = films.length ? "" : MOVIES.empty;
  } catch {
    status.textContent = MOVIES.error;
  }
}
