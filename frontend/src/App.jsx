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
  const [authView, setAuthView] = useState(null); 
  const [showCart, setShowCart] = useState(false);
  const [email, setEmail] = useState(""); // Para el Newsletter

  if (loading) return <p className="msg">Cargando...</p>;

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`¡Gracias por suscribirte con el correo: ${email}! Pronto recibirás nuestras novedades.`);
    setEmail("");
  };

  return (
    <>
      {/* 1. TOP BAR (Barra de anuncios) */}
      <div className="top-bar">
        <p>3 CUOTAS SIN INTERÉS | ENVÍO GRATIS A PARTIR DE $100.000 | RETIRO EN TIENDA SIN CARGO</p>
      </div>

      {/* 2. HEADER */}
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
              <span style={{ color: "var(--gold)", fontSize: 13, alignSelf: "center", fontWeight: 'bold' }}>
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

      {/* 3. CONTENIDO PRINCIPAL */}
      <main className="container"> 
        {view === "catalog" && <Catalog />}
        {view === "admin" && user?.role === "admin" && <Admin />}
      </main>

      {/* 4. BANNER PROMOCIONAL */}
      <div className="promo-banner">
        <h2>3x2 EN SELECCIONADOS</h2>
        <p>Aprovechá esta promoción exclusiva en prendas seleccionadas.</p>
        <button className="btn primary" style={{ marginTop: 16 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Ver Productos
        </button>
      </div>

      {/* 5. BENEFICIOS (Como en Macowens) */}
      <section className="benefits-section">
        <div className="benefits-grid">
          <div className="benefit-card">
            <span className="benefit-icon">🚚</span>
            <h4>Envío gratis a todo el país</h4>
            <p>En compras superiores a $100.000</p>
          </div>
          <div className="benefit-card">
            <span className="benefit-icon">🏬</span>
            <h4>Retiro en Tienda</h4>
            <p>Elegí tu tienda más cercana</p>
          </div>
          <div className="benefit-card">
            <span className="benefit-icon">🔒</span>
            <h4>Compra 100% segura</h4>
            <p>Tu información protegida y garantizada</p>
          </div>
          <div className="benefit-card">
            <span className="benefit-icon">🔄</span>
            <h4>Cambios Simples</h4>
            <p>Hasta 30 días después de la compra</p>
          </div>
        </div>
      </section>

      {/* 6. FOOTER (Estilo Macowens) */}
      <footer className="footer-main">
        <div className="footer-grid">
          <div className="footer-col">
            <span className="brand-name" style={{ color: 'white', fontSize: 24, display: 'block', marginBottom: 15 }}>ATELIER</span>
            <p style={{ color: '#cfd4e0', fontSize: 14, lineHeight: 1.6 }}>
              Ropa masculina elegante para el hombre moderno. Piezas seleccionadas para un estilo clásico y sofisticado.
            </p>
          </div>
          
          <div className="footer-col">
            <h4>Ayuda</h4>
            <ul>
              <li><a href="#">Preguntas Frecuentes</a></li>
              <li><a href="#">Guía de Talles</a></li>
              <li><a href="#">Envíos y Devoluciones</a></li>
              <li><a href="#">Contacto</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legales</h4>
            <ul>
              <li><a href="#">Términos y Condiciones</a></li>
              <li><a href="#">Política de Privacidad</a></li>
              <li><a href="#">Defensa al Consumidor</a></li>
            </ul>
          </div>

          <div className="footer-col newsletter-col">
            <h4>Newsletter</h4>
            <p style={{ color: '#cfd4e0', fontSize: 13, marginBottom: 10 }}>Suscribite para recibir novedades y ofertas exclusivas antes que nadie.</p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input 
                type="email" 
                placeholder="Tu correo electrónico" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
              <button type="submit">ENVIAR</button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2026 Atelier - Ropa masculina elegante. Proyecto Final DSW.</p>
        </div>
      </footer>

      {/* MODALES (Carrito y Auth) */}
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