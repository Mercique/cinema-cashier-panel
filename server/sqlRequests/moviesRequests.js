import { executeQuery, readSql } from "../database/database.js";

const moviesQuery = readSql("get_movies.sql");
const movieByIdQuery = readSql("get_movie_by_id.sql");

export function getMovies() {
  return executeQuery(moviesQuery);
}

export async function getMovieById(id) {
  const movies = await executeQuery(movieByIdQuery, [id]);
  return movies[0] || null;
}
