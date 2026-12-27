SELECT
    EXISTS (SELECT 1 FROM sessions WHERE Session_id = ?) AS sessionExists,
    (SELECT duration_min FROM movie WHERE Movie_id = ?) AS durationMin,
    (SELECT seats_count FROM halls WHERE Halls_id = ?) AS capacity,
    (SELECT SUM(ticket_count) FROM bookings WHERE session_id = ?) AS booked;
