import { escapeHtml } from "../../../js/escapeHtml.js";
import { MOVIES } from "../constants/moviesConstants.js";

export function MoviesPoster({ src, title }) {
  const alt = title ? `Постер фильма «${escapeHtml(title)}»` : "Постер фильма";
  if (!src?.trim()) {
    return `<img class="poster-placeholder" src="${MOVIES.fallbackPoster}" alt="${alt} недоступен">`;
  }

  return `<img class="movie-poster" src="${escapeHtml(src)}" alt="${alt}">`;
}
