import { PAGE } from "../../../js/constants.js";
import { notFound } from "../../../components/notFound/notFound.js";
import { MOVIES } from "../constants/index.js";
import { getMovies } from "../utils/getMovies.js";
import { setPoster } from "../utils/setPoster.js";

export async function loadMoviePage(id) {
  const main = document.querySelector("main");
  main.textContent = MOVIES.loading;

  try {
    const movies = await getMovies();
    const movie = movies.find((item) => item.id === id);
    if (!movie) {
      document.title = `404 — ${PAGE.notFound} | ${PAGE.name}`;
      main.outerHTML = notFound();
      return;
    }

    document.title = `${movie.title} | ${PAGE.name}`;
    main.className = "movie-details";
    main.innerHTML = `
      <img alt="">
      <div>
        <h1></h1>
        <p class="movie-meta"></p>
        <p class="movie-description"></p>
        <a class="primary-button" href="/">${PAGE.home}</a>
      </div>
    `;
    setPoster(main.querySelector("img"), movie.poster);
    main.querySelector("h1").textContent = movie.title;
    main.querySelector(".movie-meta").textContent = `${movie.format} · ${movie.genre}`;
    main.querySelector(".movie-description").textContent = movie.description;
  } catch {
    main.textContent = MOVIES.error;
  }
}
