SELECT Movie_id, name, description, genre, format, img_path, is_active, duration_min
FROM movie
ORDER BY is_active DESC, Movie_id ASC;
