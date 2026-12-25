import { MOVIES } from "../constants/moviesConstants.js";

export function moviesSearch(section) {
  const search = section.querySelector(".movies-search");
  const status = section.querySelector(".movies-status");
  const cards = section.querySelectorAll(".movie-card");
  let timer;

  search.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const query = search.value.trim().toLowerCase();
      let found = false;

      for (const card of cards) {
        const title = card.querySelector(".movie-card-title").textContent;
        card.hidden = !title.toLowerCase().includes(query);
        if (!card.hidden) {
          found = true;
        }
      }

      status.hidden = found;
    }, MOVIES.searchDelay);
  });
}
