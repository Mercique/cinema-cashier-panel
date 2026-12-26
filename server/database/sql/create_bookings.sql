CREATE TABLE bookings (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  session_id INT NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  ticket_count INT NOT NULL CHECK (ticket_count > 0),
  UNIQUE (session_id, full_name),
  FOREIGN KEY (session_id) REFERENCES sessions (Session_id)
    ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_ci;
