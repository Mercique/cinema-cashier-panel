INSERT INTO bookings (session_id, full_name, ticket_count)
VALUES (?, ?, ?)
ON DUPLICATE KEY UPDATE
    id = LAST_INSERT_ID(id),
    ticket_count = ticket_count + ?;
