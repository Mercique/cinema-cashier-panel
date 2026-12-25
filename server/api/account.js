const users = [
  { username: "cashier", password: "cashier123", role: "Кассир" },
  { username: "visitor", password: "visitor123", role: "Посетитель" },
];

export function login(req, res) {
  const { username, password } = req.body ?? {};
  const fields = [];
  if (typeof username !== "string" || !username.trim()) {
    fields.push("username");
  }
  if (typeof password !== "string" || !password.trim()) {
    fields.push("password");
  }
  if (fields.length) {
    const labels = fields.map((field) => {
      return field === "username" ? "логин" : "пароль";
    });
    return res.status(400).json({
      status: 400,
      code: "REQUIRED_FIELDS",
      message: "Укажите " + labels.join(" и ") + ".",
      fields,
    });
  }

  const user = users.find((item) => {
    return item.username === username.trim() && item.password === password;
  });
  if (!user) {
    return res.status(401).json({
      status: 401,
      code: "INVALID_CREDENTIALS",
      message: "Неверный логин или пароль.",
      fields: ["username", "password"],
    });
  }

  res.json({ username: user.username, role: user.role });
}
