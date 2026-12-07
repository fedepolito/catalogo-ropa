const express = require("express");
const multer = require("multer");
const { requireAuth, requireAdmin } = require("../middleware/auth");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

// POST /api/uploads  (multipart/form-data con campo "image")
router.post("/", requireAuth, requireAdmin, upload.single("image"), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: "Falta el archivo" });
    if (!process.env.IMGBB_KEY) return res.status(500).json({ error: "Falta IMGBB_KEY en .env" });

    const form = new FormData();
    form.append("key", process.env.IMGBB_KEY);
    form.append("image", req.file.buffer.toString("base64"));

    const r = await fetch("https://api.imgbb.com/1/upload", { method: "POST", body: form });
    const data = await r.json();
    if (!data.success) return res.status(502).json({ error: "Falló la subida a ImgBB" });

    res.json({ url: data.data.url, thumb: data.data.thumb?.url });
  } catch (err) { next(err); }
});

module.exports = router;