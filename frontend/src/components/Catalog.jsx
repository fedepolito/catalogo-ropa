import { useEffect, useState } from "react";
import { getProducts, CATEGORIES, formatPrice } from "../api.js";
import ProductImage from "./ProductImage.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState(""); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const [selected, setSelected] = useState(null);
  const [selectedSize, setSelectedSize] = useState(""); 
  const [qty, setQty] = useState(1); 
  const [added, setAdded] = useState(false);
  
  const [viewers, setViewers] = useState(0);
  const { add } = useCart();

  useEffect(() => {
    const t = setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        setProducts(await getProducts({ category, search }));
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => clearTimeout(t);
  }, [category, search]);

  useEffect(() => {
    setAdded(false);
    setSelectedSize(""); 
    setQty(1); 
    if (selected) {
      setViewers(Math.floor(Math.random() * 12) + 3); 
    }
  }, [selected]);

  const handleAdd = () => {
    if (!selectedSize) {
      return alert("Por favor, seleccioná un talle antes de agregar al carrito.");
    }
    add(selected, qty, selectedSize); 
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const consultProduct = (product) => {
    const phone = "5491122334455"; 
    const text = `Hola Atelier! Me interesa consultar por el producto: *${product.name}* (${formatPrice(product.price)}). ¿Tienen disponibilidad?`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank");
  };

  let displayedProducts = [...products];
  if (sortOrder === "asc") displayedProducts.sort((a, b) => a.price - b.price);
  if (sortOrder === "desc") displayedProducts.sort((a, b) => b.price - a.price);

  const defaultDescription = "Confeccionada con materiales de primera calidad para garantizar durabilidad y confort. Un diseño atemporal y versátil, ideal para destacar en ocasiones formales o para elevar un look casual.";
  const relatedProducts = selected ? products.filter(p => p.category !== selected.category && p.stock > 0).slice(0, 2) : [];

  return (
    <section>
      <div className="hero">
        <h1>Elegancia en cada detalle</h1>
        <p>Descubrí nuestra nueva colección de ropa masculina.</p>
      </div>

      {/* FILTROS Y BUSCADOR */}
      <div className="filters">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            type="search"
            placeholder="Buscar por prenda o categoría..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ flex: 1, minWidth: '250px' }}
          />
          <select 
            value={sortOrder} 
            onChange={(e) => setSortOrder(e.target.value)}
            style={{ padding: '14px', borderRadius: 8, border: '1px solid var(--line)', background: '#fff', cursor: 'pointer', fontSize: 15, fontFamily: 'Arial' }}
          >
            <option value="">Ordenar por...</option>
            <option value="asc">Menor precio</option>
            <option value="desc">Mayor precio</option>
          </select>
        </div>
        
        <div className="chips">
          <button className={category === "" ? "chip active" : "chip"} onClick={() => setCategory("")}>Todos</button>
          {CATEGORIES.map((c) => (
            <button key={c} className={category === c ? "chip active" : "chip"} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
      </div>

      {error && <p className="msg error">{error}</p>}
      {loading && <p className="msg">Cargando colección...</p>}
      {!loading && !error && displayedProducts.length === 0 && <p className="msg">No se encontraron productos.</p>}

      {/* GRILLA DE PRODUCTOS */}
      <div className="grid">
        {displayedProducts.map((p) => (
          <article key={p._id} className={`card ${p.stock <= 0 ? 'out-of-stock' : ''}`} onClick={() => setSelected(p)}>
            <ProductImage src={p.image} name={p.name} className="card-img" />
            <div className="card-body">
              <span className="card-cat">{p.category}</span>
              <h3>{p.name}</h3>
              <p className="price">{formatPrice(p.price)}</p>
            </div>
          </article>
        ))}
      </div>

      {/* MODAL DEL PRODUCTO */}
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Cerrar">×</button>
            <ProductImage src={selected.image} name={selected.name} className="modal-img" />
            
            <div className="modal-body">
              <span className="card-cat">{selected.category}</span>
              <h2>{selected.name}</h2>
              
              {/* FOMO: PRUEBA SOCIAL */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '5px 0 15px' }}>
                <span style={{ fontSize: 13, color: 'var(--whatsapp)', fontWeight: 'bold' }}>
                  🔥 {viewers} personas están viendo esto ahora
                </span>
              </div>

              <p className="price" style={{ fontSize: 26, marginBottom: 5 }}>{formatPrice(selected.price)}</p>
              <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 0, marginBottom: 15 }}>
                3 cuotas sin interés de {formatPrice(selected.price / 3)}
              </p>

              <p style={{ lineHeight: 1.6, color: '#555' }}>
                {selected.description || defaultDescription}
              </p>
              
              {/* FOMO: ESCASEZ */}
              <p className={selected.stock > 0 ? "stock ok" : "stock none"} style={{ marginBottom: 20 }}>
                {selected.stock > 0 
                  ? (selected.stock <= 5 ? `⚠️ ¡Apurate! Solo quedan ${selected.stock} unidades.` : `✓ ${selected.stock} unidades disponibles`) 
                  : "✕ Sin stock por el momento"}
              </p>

              {selected.stock > 0 && (
                <>
                  <div style={{ marginBottom: 20 }}>
                    <p style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 8 }}>Seleccioná tu talle:</p>
                    <div style={{ display: 'flex', gap: 10 }}>
                      {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                        <button
                          key={size}
                          className={`chip ${selectedSize === size ? 'active' : ''}`}
                          onClick={() => setSelectedSize(size)}
                          style={{ minWidth: '45px', justifyContent: 'center', borderRadius: 4, padding: '8px 0' }}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginBottom: 20 }}>
                    <p style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 8 }}>Cantidad:</p>
                    <div className="qty-selector">
                      <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                      <input type="number" value={qty} readOnly />
                      <button onClick={() => setQty(Math.min(selected.stock, qty + 1))}>+</button>
                    </div>
                  </div>
                </>
              )}

              {selected.stock > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                  <button className="btn primary" style={{ width: "100%", padding: '16px', fontSize: 16 }} onClick={handleAdd}>
                    {added ? "✓ Agregado al carrito" : "Agregar al carrito"}
                  </button>
                  <button className="btn whatsapp" style={{ width: "100%" }} onClick={() => consultProduct(selected)}>
                    Consultar por WhatsApp
                  </button>
                </div>
              ) : (
                <button className="btn whatsapp" style={{ width: "100%" }} onClick={() => consultProduct(selected)}>
                  Avisame cuando llegue
                </button>
              )}

              {/* ACORDEONES */}
              <div className="accordion-group" style={{ marginBottom: 20 }}>
                <details className="accordion-item">
                  <summary>Métodos de pago</summary>
                  <p>Aceptamos todas las tarjetas bancarias. Hasta 3 y 6 cuotas sin interés.</p>
                </details>
                <details className="accordion-item">
                  <summary>Métodos de envío</summary>
                  <p>Envío a todo el país. Retiro en tienda disponible.</p>
                </details>
              </div>

              {/* CROSS-SELLING */}
              {relatedProducts.length > 0 && (
                <div style={{ borderTop: '1px solid var(--line)', paddingTop: 20 }}>
                  <h3 style={{ fontSize: 16, marginBottom: 15 }}>Completá el look</h3>
                  <div style={{ display: 'flex', gap: 10 }}>
                    {relatedProducts.map(rel => (
                      <div key={rel._id} style={{ flex: 1, cursor: 'pointer' }} onClick={() => setSelected(rel)}>
                        <div style={{ height: 100, borderRadius: 8, overflow: 'hidden', marginBottom: 8 }}>
                          <ProductImage src={rel.image} name={rel.name} className="card-img" style={{ height: '100%' }} />
                        </div>
                        <p style={{ fontSize: 12, fontWeight: 'bold', margin: 0, lineHeight: 1.2 }}>{rel.name}</p>
                        <p style={{ fontSize: 12, color: 'var(--muted)', margin: '4px 0 0' }}>{formatPrice(rel.price)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </section>
  );
}