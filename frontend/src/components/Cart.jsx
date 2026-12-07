import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../api.js";
import ProductImage from "./ProductImage.jsx";

export default function Cart({ onClose }) {
  const { items, remove, setQty, clear, total } = useCart();

  const checkout = () => {
    if (!items.length) return;
    alert(`¡Gracias por tu compra!\nTotal: ${formatPrice(total)}\n\n(Esto es una demo: en producción se integraría MercadoPago / Stripe).`);
    clear();
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" style={{ gridTemplateColumns: "1fr", maxWidth: 520 }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="modal-body">
          <h2>Tu carrito</h2>
          {items.length === 0 && <p className="msg">El carrito está vacío.</p>}
          {items.map((i) => (
            <div key={i._id} style={{ display: "flex", gap: 12, alignItems: "center", borderBottom: "1px solid var(--line)", padding: "12px 0" }}>
              <div style={{ width: 60, height: 60, flex: "0 0 60px" }}>
                <ProductImage src={i.image} name={i.name} className="card-img" />
              </div>
              <div style={{ flex: 1 }}>
                <strong>{i.name}</strong>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>{formatPrice(i.price)} c/u</div>
              </div>
              <input
                type="number" min="1" max={i.stock || undefined} value={i.qty}
                onChange={(e) => setQty(i._id, Number(e.target.value))}
                style={{ width: 60, padding: 6 }}
              />
              <button className="btn danger" onClick={() => remove(i._id)}>×</button>
            </div>
          ))}
          {items.length > 0 && (
            <>
              <p style={{ textAlign: "right", fontSize: 18, marginTop: 16 }}>
                Total: <strong>{formatPrice(total)}</strong>
              </p>
              <div className="form-actions">
                <button className="btn" onClick={clear}>Vaciar</button>
                <button className="btn primary" onClick={checkout}>Comprar</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}