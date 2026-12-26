import { readFile } from "node:fs/promises";
import { pool } from "../database/pool.js";

const sqlDir = new URL("../database/sql/", import.meta.url);
const moviesQuery = await readFile(new URL("get_movies.sql", sqlDir), "utf8");
const movieByIdQuery = await readFile(new URL("get_movie_by_id.sql", sqlDir), "utf8");

export async function getMovies() {
  const [movies] = await pool.execute(moviesQuery);
  return movies;
}

export async function getMovieById(id) {
  const [movies] = await pool.execute(movieByIdQuery, [id]);
  return movies[0] ?? null;
}
