const prisma = require('../config/db');

exports.register = async (req, res) => {
  const { fullName, email, phone, password } = req.body;
  try {
    const existingUser = await prisma.user.findFirst({ where: { OR: [{ email }, { phone }] } });
    if (existingUser) return res.status(400).json({ success: false, error: "Email/HP sudah terdaftar" });

    const user = await prisma.user.create({ data: { fullName, email, phone, password } });
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server error" });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || user.password !== password) return res.status(401).json({ success: false, error: "Login gagal" });
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server error" });
  }
};