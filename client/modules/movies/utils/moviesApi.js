import { request } from "../../../js/api.js";
import { MOVIES } from "../constants/moviesConstants.js";

export async function moviesApi() {
  const films = await request("GET", MOVIES.url);
  if (!Array.isArray(films)) {
    throw new Error(MOVIES.error);
  }
  return films;
}
