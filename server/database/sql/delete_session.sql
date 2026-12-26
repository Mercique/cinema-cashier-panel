DELETE FROM sessions
WHERE CAST(Session_id AS CHAR) = ?;
