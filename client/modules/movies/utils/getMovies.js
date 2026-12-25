import { MOVIES } from "../constants/index.js";

export async function getMovies() {
  const response = await fetch(MOVIES.url);
  if (!response.ok) {
    throw new Error(MOVIES.error);
  }
  return response.json();
}
