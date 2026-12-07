import { useState } from "react";
import { CATEGORIES, uploadImage } from "../api.js";

export default function ProductForm({ product, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: product.name || "",
    category: product.category || CATEGORIES[0],
    price: product.price ?? "",
    stock: product.stock ?? 0,
    image: product.image || "",
    description: product.description || "",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validación rápida en cliente
    if (!file.type.startsWith("image/")) {
      return setError("El archivo debe ser una imagen");
    }
    if (file.size > 5 * 1024 * 1024) {
      return setError("La imagen no puede superar los 5 MB");
    }

    setUploading(true);
    setError("");
    try {
      const url = await uploadImage(file);
      setForm((f) => ({ ...f, image: url }));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = ""; // permite volver a elegir el mismo archivo
    }
  };

  const quitarImagen = () => setForm((f) => ({ ...f, image: "" }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError("El nombre es obligatorio");
    if (form.price === "" || Number(form.price) < 0) return setError("Ingresá un precio válido");
    setSaving(true);
    setError("");
    try {
      await onSave({ ...form, price: Number(form.price), stock: Number(form.stock) || 0 });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <h3>{product._id ? "Editar producto" : "Nuevo producto"}</h3>
      <div className="form-grid">
        <label>
          Nombre
          <input name="name" value={form.name} onChange={change} />
        </label>
        <label>
          Categoría
          <select name="category" value={form.category} onChange={change}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Precio (ARS)
          <input name="price" type="number" min="0" value={form.price} onChange={change} />
        </label>
        <label>
          Stock
          <input name="stock" type="number" min="0" value={form.stock} onChange={change} />
        </label>

        <div className="full">
          <span style={{ fontSize: 13, color: "var(--muted)", display: "block", marginBottom: 6 }}>
            Imagen del producto
          </span>

          <input
            type="file"
            accept="image/*"
            onChange={onFile}
            disabled={uploading}
          />

          {uploading && (
            <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>
              Subiendo a ImgBB...
            </p>
          )}

          {form.image && (
            <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 12 }}>
              <img
                src={form.image}
                alt="Preview"
                style={{
                  maxHeight: 120,
                  maxWidth: 200,
                  borderRadius: 6,
                  objectFit: "cover",
                  border: "1px solid var(--line)",
                }}
              />
              <button
                type="button"
                className="btn danger"
                onClick={quitarImagen}
                style={{ fontSize: 13 }}
              >
                Quitar imagen
              </button>
            </div>
          )}

          {form.image && (
            <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 6, wordBreak: "break-all" }}>
              {form.image}
            </p>
          )}
        </div>

        <label className="full">
          Descripción
          <textarea name="description" rows="3" value={form.description} onChange={change} />
        </label>
      </div>

      {error && <p className="msg error">{error}</p>}

      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="btn primary" disabled={saving || uploading}>
          {saving ? "Guardando..." : "Guardar"}
        </button>
      </div>
    </form>
  );
}