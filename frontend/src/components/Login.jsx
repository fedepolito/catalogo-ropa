import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login({ onSuccess, onSwitch }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    try { await login(email, password); onSuccess?.(); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <form className="form" onSubmit={submit} style={{ border: "none", margin: 0 }}>
      <h3>Iniciar sesión</h3>
      <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
      <label style={{ marginTop: 10 }}>Contraseña<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
      {error && <p className="msg error">{error}</p>}
      <div className="form-actions">
        <button type="button" className="btn" onClick={onSwitch}>Crear cuenta</button>
        <button type="submit" className="btn primary" disabled={loading}>{loading ? "..." : "Ingresar"}</button>
      </div>
    </form>
  );
}