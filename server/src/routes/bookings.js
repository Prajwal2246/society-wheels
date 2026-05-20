/**
 * routes/bookings.js
 * ------------------
 * GET   /api/bookings              — list bookings for current user
 * POST  /api/bookings              — create a booking request (renter)
 * PATCH /api/bookings/:id/status  — confirm or decline booking (owner)
 */

const express = require("express");
const router = express.Router();
const { bookings, vehicles, users } = require("../data/seed");
const authMiddleware = require("../middleware/authMiddleware");

// GET /api/bookings  — returns bookings relevant to the current user
router.get("/", authMiddleware, (req, res) => {
  const user = req.user;

  const userBookings =
    user.role === "owner"
      ? bookings.filter((b) => b.ownerId === user.id)
      : bookings.filter((b) => b.renterId === user.id);

  res.json({ bookings: userBookings });
});

// POST /api/bookings  (renter creates a booking request)
router.post("/", authMiddleware, (req, res) => {
  const user = req.user;

  if (user.role !== "renter") {
    return res.status(403).json({ error: "Only renters can create bookings." });
  }

  const { vehicleId, startTime, duration, unit } = req.body;

  if (!vehicleId || !startTime || !duration || !unit) {
    return res.status(400).json({ error: "Missing required booking fields." });
  }

  const vehicle = vehicles.find((v) => v.id === vehicleId);
  if (!vehicle) {
    return res.status(404).json({ error: "Vehicle not found." });
  }
  if (!vehicle.available) {
    return res.status(409).json({ error: "Vehicle is not available." });
  }

  const totalCost =
    unit === "hours"
      ? vehicle.pricePerHour * Number(duration)
      : vehicle.pricePerDay * Number(duration);

  const newBooking = {
    id: `b_${Date.now()}`,
    vehicleId,
    renterId: user.id,
    ownerId: vehicle.ownerId,
    startTime,
    duration: Number(duration),
    unit,
    totalCost,
    status: "pending",
    createdAt: new Date().toISOString().split("T")[0],
    renterName: user.name,
    renterAvatar: user.avatar,
    vehicleName: `${vehicle.brand} ${vehicle.model}`,
  };

  bookings.push(newBooking);
  res.status(201).json({ booking: newBooking });
});

// PATCH /api/bookings/:id/status  (owner confirms or declines)
router.patch("/:id/status", authMiddleware, (req, res) => {
  const user = req.user;
  const { status } = req.body;

  const validStatuses = ["confirmed", "declined", "completed"];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: "Invalid status value." });
  }

  const booking = bookings.find((b) => b.id === req.params.id);
  if (!booking) {
    return res.status(404).json({ error: "Booking not found." });
  }

  if (booking.ownerId !== user.id) {
    return res.status(403).json({ error: "Not your booking to manage." });
  }

  booking.status = status;
  res.json({ booking });
});

module.exports = router;
