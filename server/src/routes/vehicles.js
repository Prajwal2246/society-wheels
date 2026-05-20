/**
 * routes/vehicles.js
 * ------------------
 * GET    /api/vehicles              — list all vehicles
 * POST   /api/vehicles              — add a new vehicle (auth required)
 * PATCH  /api/vehicles/:id/availability — toggle available flag (auth required)
 */

const express = require("express");
const router = express.Router();
const { vehicles, users } = require("../data/seed");
const authMiddleware = require("../middleware/authMiddleware");

// GET /api/vehicles
router.get("/", (req, res) => {
  res.json({ vehicles });
});

// POST /api/vehicles  (owner only)
router.post("/", authMiddleware, (req, res) => {
  const user = req.user;

  if (user.role !== "owner") {
    return res.status(403).json({ error: "Only owners can list vehicles." });
  }

  const {
    type, brand, model, year, color,
    pricePerHour, pricePerDay, location,
    description, regNo, insurance, features,
    dusty,
  } = req.body;

  if (!brand || !model || !pricePerHour || !pricePerDay || !location || !regNo) {
    return res.status(400).json({ error: "Missing required fields." });
  }

  const newVehicle = {
    id: `v_${Date.now()}`,
    ownerId: user.id,
    ownerName: user.name,
    ownerAvatar: user.avatar,
    ownerRating: user.rating || 0,
    type: type || "bike",
    brand,
    model,
    year: Number(year) || new Date().getFullYear(),
    color: color || "",
    dusty: dusty ?? false,
    available: true,
    pricePerHour: Number(pricePerHour),
    pricePerDay: Number(pricePerDay),
    location,
    description: description || "",
    regNo,
    insurance: insurance ?? false,
    features: features || [],
    rating: 0,
    totalRentals: 0,
  };

  vehicles.push(newVehicle);
  res.status(201).json({ vehicle: newVehicle });
});

// PATCH /api/vehicles/:id/availability  (owner only)
router.patch("/:id/availability", authMiddleware, (req, res) => {
  const user = req.user;
  const vehicle = vehicles.find((v) => v.id === req.params.id);

  if (!vehicle) {
    return res.status(404).json({ error: "Vehicle not found." });
  }

  if (vehicle.ownerId !== user.id) {
    return res.status(403).json({ error: "Not your vehicle." });
  }

  vehicle.available = !vehicle.available;
  res.json({ vehicle });
});

module.exports = router;
