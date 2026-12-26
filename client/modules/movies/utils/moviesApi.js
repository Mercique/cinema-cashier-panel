import { request } from "../../../js/api.js";
import { MOVIES } from "../constants/moviesConstants.js";

function isMovie(movie) {
  return (
    typeof movie?.id === "string" &&
    /^[1-9]\d*$/.test(movie.id) &&
    typeof movie.isActive === "boolean" &&
    typeof movie.title === "string" &&
    typeof movie.genre === "string" &&
    typeof movie.poster === "string" &&
    (movie.format === null || typeof movie.format === "string") &&
    (movie.description === null || typeof movie.description === "string")
  );
}

export async function getMovies() {
  const films = await request("GET", MOVIES.url);
  if (!Array.isArray(films) || !films.every(isMovie)) {
    throw new Error(MOVIES.error);
  }
  return films;
}

export async function getMovieById(id) {
  const movie = await request("GET", MOVIES.url + "/" + encodeURIComponent(id));
  if (!isMovie(movie) || movie.id !== id) {
    throw new Error(MOVIES.error);
  }
  return movie;
}
