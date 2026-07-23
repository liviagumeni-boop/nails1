require("dotenv").config();
const express = require("express");
const cors = require("cors");

const servicesRouter = require("./routes/services");
const galleryRouter = require("./routes/gallery");
const bookingsRouter = require("./routes/bookings");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/services", servicesRouter);
app.use("/api/gallery", galleryRouter);
app.use("/api/bookings", bookingsRouter);

app.get("/api/health", (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
