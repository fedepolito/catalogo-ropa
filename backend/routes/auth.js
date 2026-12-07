const express = require("express");
const User = require("../models/User");
const { signToken, requireAuth } = require("../middleware/auth");

const router = express.Router();

// POST /api/auth/register
router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password, adminCode } = req.body;
    // Código secreto opcional para crear admin (definilo en .env)
    const role = adminCode && adminCode === process.env.ADMIN_CODE ? "admin" : "user";

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ error: "Ese email ya está registrado" });

    const user = await User.create({ name, email, password, role });
    res.status(201).json({ user, token: signToken(user) });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/login
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: "Credenciales inválidas" });

    const ok = await user.comparePassword(password);
    if (!ok) return res.status(401).json({ error: "Credenciales inválidas" });

    res.json({ user, token: signToken(user) });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/me
router.get("/me", requireAuth, (req, res) => res.json({ user: req.user }));

module.exports = router;