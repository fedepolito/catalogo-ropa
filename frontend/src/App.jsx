import { useState } from "react";
import Catalog from "./components/Catalog.jsx";
import Admin from "./components/Admin.jsx";
import Login from "./components/Login.jsx";
import Register from "./components/Register.jsx";
import Cart from "./components/Cart.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import { CartProvider, useCart } from "./context/CartContext.jsx";

function Shell() {
  const { user, logout, loading } = useAuth();
  const { count } = useCart();
  const [view, setView] = useState("catalog");
  const [authView, setAuthView] = useState(null); // null | "login" | "register"
  const [showCart, setShowCart] = useState(false);

  if (loading) return <p className="msg">Cargando...</p>;

  const goAdmin = () => {
    if (!user) return setAuthView("login");
    if (user.role !== "admin") return alert("Tu cuenta no tiene permisos de administrador");
    setView("admin");
  };

  return (
    <>
      <header className="header">
        <div className="brand" onClick={() => setView("catalog")} style={{ cursor: "pointer" }}>
          <span className="brand-name">ATELIER</span>
          <span className="brand-sub">Ropa masculina elegante</span>
        </div>
        <nav className="nav">
          <button className={view === "catalog" ? "active" : ""} onClick={() => setView("catalog")}>Catálogo</button>
          {user?.role === "admin" && (
            <button className={view === "admin" ? "active" : ""} onClick={() => setView("admin")}>Administrar</button>
          )}
          <button onClick={() => setShowCart(true)}>
            Carrito {count > 0 && <span className="badge">{count}</span>}
          </button>
          {user ? (
            <>
              <span style={{ color: "var(--gold)", fontSize: 13, alignSelf: "center" }}>
                {user.name}{user.role === "admin" ? " (admin)" : ""}
              </span>
              <button onClick={logout}>Salir</button>
            </>
          ) : (
            <>
              <button onClick={() => setAuthView("login")}>Iniciar sesión</button>
              <button onClick={() => setAuthView("register")}>Registrarse</button>
            </>
          )}
        </nav>
      </header>

      <main className="container">
        {view === "catalog" && <Catalog />}
        {view === "admin" && user?.role === "admin" && <Admin />}
      </main>

      {showCart && <Cart onClose={() => setShowCart(false)} />}

      {authView && (
        <div className="modal-backdrop" onClick={() => setAuthView(null)}>
          <div className="modal" style={{ gridTemplateColumns: "1fr", maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setAuthView(null)}>×</button>
            {authView === "login"
              ? <Login onSuccess={() => setAuthView(null)} onSwitch={() => setAuthView("register")} />
              : <Register onSuccess={() => setAuthView(null)} onSwitch={() => setAuthView("login")} />}
          </div>
        </div>
      )}

      <footer className="footer">Atelier · Proyecto Final Desarrollo de Sistemas Web 2026</footer>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Shell />
      </CartProvider>
    </AuthProvider>
  );
}