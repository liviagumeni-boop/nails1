const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

const OPEN_HOURS = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

// GET /api/bookings/availability?date=YYYY-MM-DD -> which slots are already taken
router.get("/availability", async (req, res) => {
  const { date } = req.query;
  if (!date) return res.status(400).json({ error: "date query param is required (YYYY-MM-DD)." });
  try {
    const taken = await prisma.booking.findMany({
      where: { date, status: { not: "cancelled" } },
      select: { time: true },
    });
    const takenTimes = taken.map((b) => b.time);
    const available = OPEN_HOURS.filter((t) => !takenTimes.includes(t));
    res.json({ date, allSlots: OPEN_HOURS, taken: takenTimes, available });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not check availability." });
  }
});

// POST /api/bookings -> create a booking request
router.post("/", async (req, res) => {
  const { name, email, phone, serviceName, date, time, notes } = req.body;

  if (!name || !email || !phone || !serviceName || !date || !time) {
    return res.status(400).json({ error: "name, email, phone, serviceName, date and time are all required." });
  }

  try {
    const clash = await prisma.booking.findFirst({
      where: { date, time, status: { not: "cancelled" } },
    });
    if (clash) {
      return res.status(409).json({ error: "That time slot was just taken. Please pick another." });
    }

    const booking = await prisma.booking.create({
      data: { name, email, phone, serviceName, date, time, notes: notes || null, status: "pending" },
    });
    res.status(201).json(booking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not create booking." });
  }
});

module.exports = router;
