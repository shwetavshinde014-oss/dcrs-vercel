let users = [];

export default function handler(req, res) {
  const { email, password, role } = JSON.parse(req.body);

  users.push({ email, password, role });

  res.status(200).json({ role });
}