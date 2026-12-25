import { FILMS_PATH } from "../../../js/routes.js";
import { setPoster } from "../utils/setPoster.js";

export function movieCard({ id, title, poster, format, genre }) {
  const card = document.createElement("a");
  card.className = "movie-card";
  card.href = `${FILMS_PATH}/${id}`;
  card.innerHTML = `
    <img alt="">
    <div class="movie-caption">
      <h2></h2>
      <p><strong></strong><span></span></p>
    </div>
  `;

  setPoster(card.querySelector("img"), poster);
  card.querySelector("h2").textContent = title;
  card.querySelector("strong").textContent = format;
  card.querySelector("span").textContent = genre;
  return card;
}
