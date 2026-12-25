import { MoviesPoster } from "../components/MoviesPoster.js";

export function moviesPosterError(event) {
  const image = event.target;
  if (image.matches("img.movie-poster")) {
    image.outerHTML = MoviesPoster({});
  }
}
