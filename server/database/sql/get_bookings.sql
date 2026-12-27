SELECT id, full_name AS fullName, ticket_count AS ticketCount
FROM bookings
WHERE session_id = ?
ORDER BY full_name, id;
