SELECT in_login AS username, 'Кассир' AS `role`
FROM internal_users
WHERE in_login = ? AND in_password = ? AND in_role = 'cashier'

UNION ALL

SELECT ex_login AS username, 'Посетитель' AS `role`
FROM external_users
WHERE ex_login = ? AND ex_password = ?
LIMIT 2;
