SELECT in_login AS username,
       CASE in_role
         WHEN 'admin' THEN 'Администратор'
         WHEN 'cashier' THEN 'Кассир'
         ELSE in_role
       END AS `role`
FROM internal_users
WHERE in_login = ? AND in_password = ?
