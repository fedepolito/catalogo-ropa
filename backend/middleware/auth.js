const jwt = require("jsonwebtoken");
const User = require("../models/User");

const SECRET = process.env.JWT_SECRET || "cambiar-en-produccion";

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, SECRET, { expiresIn: "7d" });

// Verifica el token y adjunta req.user
const requireAuth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return res.status(401).json({ error: "No autenticado" });

    const payload = jwt.verify(token, SECRET);
    const user = await User.findById(payload.id);
    if (!user) return res.status(401).json({ error: "Usuario no válido" });

    req.user = user;
    next();
  } catch {
    res.status(401).json({ error: "Token inválido o expirado" });
  }
};

const requireAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ error: "Acceso solo para administradores" });
  }
  next();
};

module.exports = { signToken, requireAuth, requireAdmin };