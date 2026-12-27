import { getUserByCredentials } from "../sqlRequests/accountRequests.js";

export async function login(req, res) {
  const { username, password } = req.body || {};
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
      status:  400,
      code:    "REQUIRED_FIELDS",
      message: "Укажите " + labels.join(" и ") + ".",
      fields,
    });
  }

  const user = await getUserByCredentials(username.trim(), password);
  if (!user) {
    return res.status(401).json({
      status:  401,
      code:    "INVALID_CREDENTIALS",
      message: "Неверный логин или пароль.",
      fields:  ["username", "password"],
    });
  }

  res.json({ username: user.username, role: user.role });
}
