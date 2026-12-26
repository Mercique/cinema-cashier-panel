UPDATE bookings AS b
JOIN sessions AS src ON src.Session_id = b.session_id
JOIN sessions AS dst ON dst.Session_id = ? AND dst.M_id = src.M_id
SET b.session_id = dst.Session_id,
    b.full_name = ?,
    b.ticket_count = ?
WHERE b.id = ? AND b.session_id = ?;
