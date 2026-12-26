SELECT in_login AS username,
       CASE in_role
         WHEN 'admin' THEN 'Администратор'
         WHEN 'cashier' THEN 'Кассир'
         ELSE in_role
       END AS `role`
FROM internal_users
WHERE in_login = ? AND in_password = ?

UNION ALL

SELECT ex_login AS username, 'Посетитель' AS `role`
FROM external_users
WHERE ex_login = ? AND ex_password = ?
LIMIT 2;
