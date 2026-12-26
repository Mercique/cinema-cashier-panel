SELECT
    EXISTS (SELECT 1 FROM sessions WHERE CAST(Session_id AS CHAR) = ?) AS sessionExists,
    (SELECT duration_min FROM movie WHERE CAST(Movie_id AS CHAR) = ? AND is_active = 1) AS durationMin,
    (SELECT seats_count FROM halls WHERE CAST(Halls_id AS CHAR) = ?) AS capacity,
    (SELECT COALESCE(SUM(ticket_count), 0) FROM bookings WHERE session_id = ?) AS booked;
