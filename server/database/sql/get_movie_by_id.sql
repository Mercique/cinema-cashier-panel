SELECT Movie_id, name, description, genre, format, img_path,
       country, year_create, producer, studio, duration_min
FROM movie
WHERE Movie_id = ?;
