const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/gallery -> all nail design/model entries
router.get("/", async (req, res) => {
  try {
    const items = await prisma.galleryItem.findMany({ orderBy: { createdAt: "desc" } });
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load gallery." });
  }
});

module.exports = router;
