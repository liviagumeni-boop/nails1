const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/services  -> all services grouped by category
router.get("/", async (req, res) => {
  try {
    const services = await prisma.service.findMany({ orderBy: [{ category: "asc" }, { price: "asc" }] });
    const grouped = services.reduce((acc, s) => {
      acc[s.category] = acc[s.category] || [];
      acc[s.category].push(s);
      return acc;
    }, {});
    res.json(grouped);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load services." });
  }
});

module.exports = router;
