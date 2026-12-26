SELECT CAST(s.Session_id AS CHAR) AS id,
       CAST(s.M_id AS CHAR) AS movieId,
       m.name AS movieTitle,
       m.duration_min AS durationMin,
       CAST(s.H_id AS CHAR) AS hallId,
       h.name AS hallName,
       DATE_FORMAT(TIMESTAMP(s.date, s.time), '%Y-%m-%dT%H:%i:%s') AS startsAt
FROM sessions AS s
JOIN movie AS m ON m.Movie_id = s.M_id
JOIN halls AS h ON h.Halls_id = s.H_id
ORDER BY s.date, s.time, s.H_id, s.Session_id;
