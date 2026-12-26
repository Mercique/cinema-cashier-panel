SELECT h.seats_count AS capacity,
       COALESCE(SUM(b.ticket_count), 0) AS booked,
       COALESCE(MAX(CASE WHEN b.full_name = ? THEN b.ticket_count END), 0) AS personal
FROM sessions AS s
JOIN halls AS h ON h.Halls_id = s.H_id
LEFT JOIN bookings AS b ON b.session_id = s.Session_id AND b.id <> ?
WHERE s.Session_id = ?
GROUP BY s.Session_id, h.seats_count;
