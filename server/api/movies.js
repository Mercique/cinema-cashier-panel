import { getMovies, getMovieById } from "../sqlRequests/moviesRequests.js";
import { ERRORS } from "../constants/index.js";

function toMovie(row) {
  return {
    id: String(row.Movie_id),
    isActive: row.is_active === 1,
    title: row.name,
    description: row.description,
    genre: row.genre,
    format: row.format,
    poster: "/assets/posters/" + row.img_path,
  };
}

export function isMovieId(id) {
  return /^[1-9]\d*$/.test(id) && Number(id) <= 2147483647;
}

export async function listMovies(req, res) {
  const movies = await getMovies();
  res.json(movies.map(toMovie));
}

export async function showMovie(req, res) {
  const { id } = req.params;
  if (!isMovieId(id)) {
    return res.status(400).json({
      status: 400, code: "INVALID_MOVIE_ID", message: ERRORS.invalidMovieId, fields: ["id"],
    });
  }

  const movie = await getMovieById(Number(id));
  if (!movie) {
    return res.status(404).json({
      status: 404, code: "MOVIE_NOT_FOUND", message: ERRORS.movieNotFound, fields: [],
    });
  }
  res.json(toMovie(movie));
}
