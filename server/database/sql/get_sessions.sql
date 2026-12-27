SELECT s.Session_id AS id,
       s.M_id AS movieId,
       m.name AS movieTitle,
       m.duration_min AS durationMin,
       s.H_id AS hallId,
       h.name AS hallName,
       h.seats_count AS capacity,
       (SELECT CAST(COALESCE(SUM(b.ticket_count), 0) AS UNSIGNED)
        FROM bookings AS b
        WHERE b.session_id = s.Session_id
       ) AS booked,
       DATE_FORMAT(TIMESTAMP(s.date, s.time), '%Y-%m-%dT%H:%i:%s') AS startsAt
FROM sessions AS s
JOIN movie AS m ON m.Movie_id = s.M_id
JOIN halls AS h ON h.Halls_id = s.H_id
ORDER BY s.date, s.time, s.H_id, s.Session_id;
