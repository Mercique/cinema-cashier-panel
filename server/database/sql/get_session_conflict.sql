SELECT s.Session_id
FROM sessions AS s
JOIN movie AS m ON m.Movie_id = s.M_id
WHERE s.H_id = ?
  AND s.Session_id <> ?
  AND TIMESTAMPDIFF(SECOND, ?, TIMESTAMP(s.date, s.time)) < ?
  AND TIMESTAMPDIFF(SECOND, TIMESTAMP(s.date, s.time), ?) < (m.duration_min + ?) * 60
LIMIT 1;
