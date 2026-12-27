import { getMovies, getMovieById } from "../sqlRequests/moviesRequests.js";
import { ERRORS } from "../constants/index.js";

function toMovie(row) {
  return {
    id:          String(row.Movie_id),
    isActive:    row.is_active === 1,
    title:       row.name,
    durationMin: row.duration_min,
    description: row.description,
    genre:       row.genre,
    format:      row.format,
    poster:      "/assets/posters/" + row.img_path,
  };
}

export async function listMovies(req, res) {
  const movies = await getMovies();
  res.json(movies.map(toMovie));
}

export async function showMovie(req, res) {
  const { id } = req.params;
  const movie = await getMovieById(id);
  if (!movie) {
    return res.status(404).json({
      status:  404, 
      code:    "MOVIE_NOT_FOUND", 
      message: ERRORS.movieNotFound, 
      fields:  [],
    });
  }
  res.json({
    ...toMovie(movie),
    country:     movie.country,
    yearCreated: movie.year_create,
    producer:    movie.producer,
    studio:      movie.studio,
  });
}
