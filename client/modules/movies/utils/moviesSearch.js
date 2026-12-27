import { MOVIES } from "../constants/moviesConstants.js";

export function moviesSearch(section) {
  const search = section.querySelector(".movies-search");
  const status = section.querySelector(".movies-status");
  const cards = section.querySelectorAll(".movie-card");
  let timer;

  search.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(filterMovies, MOVIES.searchDelay);
  });

  function filterMovies() {
    const query = search.value.trim().toLowerCase();
    let found = false;

    for (const card of cards) {
      const title = card.querySelector(".movie-card-title").textContent;
      const matches = title.toLowerCase().includes(query);
      card.hidden = !matches;
      if (matches) {
        found = true;
      }
    }
    status.hidden = found;
  }
}
