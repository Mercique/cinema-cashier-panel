SELECT Movie_id, name, description, genre, format, img_path, is_active,
       country, year_create, producer, studio, duration_min
FROM movie
WHERE CAST(Movie_id AS CHAR) = ? AND is_active = TRUE;
