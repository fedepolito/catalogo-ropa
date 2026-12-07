import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register({ onSuccess, onSwitch }) {
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", adminCode: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) return setError("La contraseña debe tener al menos 6 caracteres");
    setLoading(true); setError("");
    try { await register(form.name, form.email, form.password, form.adminCode); onSuccess?.(); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <form className="form" onSubmit={submit} style={{ border: "none", margin: 0 }}>
      <h3>Crear cuenta</h3>
      <label>Nombre<input name="name" value={form.name} onChange={change} required /></label>
      <label style={{ marginTop: 10 }}>Email<input name="email" type="email" value={form.email} onChange={change} required /></label>
      <label style={{ marginTop: 10 }}>Contraseña<input name="password" type="password" value={form.password} onChange={change} required /></label>
      <label style={{ marginTop: 10 }}>
        Código de administrador (opcional)
        <input name="adminCode" value={form.adminCode} onChange={change} placeholder="Solo si tenés el código" />
      </label>
      {error && <p className="msg error">{error}</p>}
      <div className="form-actions">
        <button type="button" className="btn" onClick={onSwitch}>Ya tengo cuenta</button>
        <button type="submit" className="btn primary" disabled={loading}>{loading ? "..." : "Registrarme"}</button>
      </div>
    </form>
  );
}