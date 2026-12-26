import { readFileSync } from "node:fs";
import path from "node:path";
import { executeQuery } from "../database/database.js";

const sqlDir = path.join(import.meta.dirname, "../database/sql");
const moviesQuery = readFileSync(path.join(sqlDir, "get_movies.sql"), "utf8");
const movieByIdQuery = readFileSync(path.join(sqlDir, "get_movie_by_id.sql"), "utf8");

export function getMovies() {
  return executeQuery(moviesQuery);
}

export async function getMovieById(id) {
  const movies = await executeQuery(movieByIdQuery, [id]);
  return movies[0] ?? null;
}
