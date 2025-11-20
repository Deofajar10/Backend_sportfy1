const prisma = require('../config/db');

exports.getAllCourts = async (req, res) => {
  try {
    const courts = await prisma.court.findMany();
    res.json(courts);
  } catch (error) {
    res.status(500).json({ error: "Gagal mengambil data lapangan" });
  }
};