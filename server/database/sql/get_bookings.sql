SELECT CAST(id AS CHAR) AS id,
       full_name AS fullName,
       ticket_count AS ticketCount
FROM bookings
WHERE session_id = ?
ORDER BY full_name, id;
