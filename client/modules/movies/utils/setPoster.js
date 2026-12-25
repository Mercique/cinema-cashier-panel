import { MOVIES } from "../constants/index.js";

export function setPoster(image, poster) {
  function showPlaceholder() {
    image.onerror = null;
    image.classList.add("poster-placeholder");
    image.src = MOVIES.fallbackPoster;
  }

  if (!poster?.trim()) {
    showPlaceholder();
    return;
  }

  image.onerror = showPlaceholder;
  image.src = poster;
}
