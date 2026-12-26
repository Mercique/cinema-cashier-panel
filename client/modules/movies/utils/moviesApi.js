import { request } from "../../../js/api.js";
import { MOVIES } from "../constants/moviesConstants.js";

export function getMovies() {
  return request("GET", MOVIES.url);
}

export function getMovieById(id) {
  return request("GET", MOVIES.url + "/" + encodeURIComponent(id));
}
