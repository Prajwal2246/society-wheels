/**
 * routes/auth.js
 * --------------
 * POST /api/auth/login    — validate credentials, return user
 * POST /api/auth/register — create new user, return user
 */

const express = require("express");
const router = express.Router();
const { users } = require("../data/seed");

// POST /api/auth/login
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  const user = users.find(
    (u) => u.email === email.trim() && u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  // Return user without password
  const { password: _pwd, ...safeUser } = user;
  res.json({ user: safeUser });
});

// POST /api/auth/register
router.post("/register", (req, res) => {
  const { name, email, phone, password, role } = req.body;

  if (!name || !email || !phone || !password || !role) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const exists = users.find((u) => u.email === email.trim());
  if (exists) {
    return res.status(409).json({ error: "Email already registered." });
  }

  const initials = name
    .trim()
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const newUser = {
    id: `u_${Date.now()}`,
    name: name.trim(),
    email: email.trim(),
    password,
    phone,
    role,
    avatar: initials,
    verified: false,
    rating: 0,
    totalRentals: 0,
    earnings: 0,
  };

  users.push(newUser);

  const { password: _pwd, ...safeUser } = newUser;
  res.status(201).json({ user: safeUser });
});

module.exports = router;
