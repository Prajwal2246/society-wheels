/**
 * server.js
 * ---------
 * SocietyWheels Express API entry point.
 * Listens on PORT 5001 (configurable via environment variable).
 *
 * Routes:
 *   /api/auth      — login, register
 *   /api/vehicles  — list, add, toggle availability
 *   /api/bookings  — list, create, update status
 */

const express = require("express");
const cors = require("cors");

const authRoutes = require("./src/routes/auth");
const vehicleRoutes = require("./src/routes/vehicles");
const bookingRoutes = require("./src/routes/bookings");

const app = express();
const PORT = process.env.PORT || 5001;

// ── Middleware ──────────────────────────────────────────────
app.use(cors({ origin: "http://localhost:5173" })); // Vite dev server
app.use(express.json());

// ── Routes ─────────────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/bookings", bookingRoutes);

// ── Health check ───────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ── 404 fallback ───────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found` });
});

// ── Start ──────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 SocietyWheels API running at http://localhost:${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health\n`);
});
