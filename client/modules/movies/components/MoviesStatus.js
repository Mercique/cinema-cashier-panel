import { MOVIES } from "../constants/moviesConstants.js";

export function MoviesStatus({ status }) {
  if (status === MOVIES.loading) {
    return `<p class="movies-status">${status}</p>`;
  }

  return `
    <form class="movies-reload" method="get">
      <p class="movies-status">${status}</p>
      <button class="primary-button" type="submit">${MOVIES.reload}</button>
    </form>
  `;
}
