SELECT ex_login AS username, 'Посетитель' AS `role`
FROM external_users
WHERE ex_login = ? AND ex_password = ?
