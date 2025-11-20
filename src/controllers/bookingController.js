const prisma = require('../config/db');

exports.createBooking = async (req, res) => {
  const { userId, courtId, date, time, price, teamName, findOpponent, findPlayers } = req.body;
  const bookingCode = `${courtId.substring(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

  try {
    const existing = await prisma.booking.findFirst({
      where: { courtId, date: new Date(date), timeSlot: time, NOT: { status: "Dibatalkan" } }
    });

    if (existing) return res.status(400).json({ success: false, error: "Slot sudah diambil!" });

    const booking = await prisma.booking.create({
      data: {
        userId: parseInt(userId),
        courtId,
        date: new Date(date),
        timeSlot: time,
        totalPrice: parseFloat(price),
        bookingCode,
        teamName,
        findOpponent: findOpponent || false,
        findPlayers: findPlayers || false
      }
    });
    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, error: "Gagal booking" });
  }
};

exports.getSchedule = async (req, res) => {
  const { courtId, date } = req.query;
  try {
    const bookings = await prisma.booking.findMany({
      where: { courtId, date: new Date(date), NOT: { status: "Dibatalkan" } },
      select: { timeSlot: true, findOpponent: true, teamName: true }
    });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: "Gagal ambil jadwal" });
  }
};

exports.checkBooking = async (req, res) => {
  const { code, phone } = req.query;
  try {
    const booking = await prisma.booking.findFirst({
      where: { OR: [{ bookingCode: code }, { user: { phone: phone } }] },
      include: { court: true, user: true },
      orderBy: { createdAt: 'desc' }
    });
    if (!booking) return res.status(404).json({ error: "Booking tidak ditemukan" });

    const formatted = {
        bookingCode: booking.bookingCode,
        court: booking.court.name,
        date: booking.date.toISOString().split('T')[0],
        time: booking.timeSlot,
        price: Number(booking.totalPrice),
        name: booking.user.fullName,
        phone: booking.user.phone,
        status: booking.status
    };
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

exports.getOpenMatches = async (req, res) => {
  try {
    const matches = await prisma.booking.findMany({
      where: { findOpponent: true },
      include: { court: true, user: { select: { phone: true } } },
      orderBy: { date: 'asc' }
    });
    
    const formatted = matches.map(m => ({
      id: m.id,
      teamName: m.teamName || "Tim Tanpa Nama",
      sport: m.court.sport,
      court: m.court.name,
      date: m.date.toISOString().split('T')[0],
      time: m.timeSlot,
      contact: m.user.phone,
      skillLevel: "Menengah"
    }));
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: "Gagal ambil open match" });
  }
};

exports.getUserHistory = async (req, res) => {
    const { userId } = req.params;
    try {
      const bookings = await prisma.booking.findMany({
        where: { userId: parseInt(userId) },
        include: { court: true },
        orderBy: { createdAt: 'desc' }
      });
      const formatted = bookings.map(b => ({
        id: b.id,
        bookingCode: b.bookingCode,
        courtName: b.court.name,
        date: b.date.toISOString().split('T')[0],
        time: b.timeSlot,
        price: Number(b.totalPrice),
        status: b.status,
      }));
      res.json(formatted);
    } catch (error) {
      res.status(500).json({ error: "Gagal ambil riwayat" });
    }
};