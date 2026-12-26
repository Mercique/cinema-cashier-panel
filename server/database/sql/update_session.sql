UPDATE sessions
SET M_id = ?, H_id = ?, `date` = ?, `time` = ?
WHERE CAST(Session_id AS CHAR) = ?;
