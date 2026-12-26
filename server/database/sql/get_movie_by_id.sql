SELECT Movie_id, name, description, genre, format, img_path, is_active
FROM movie
WHERE Movie_id = ? AND is_active = TRUE;
