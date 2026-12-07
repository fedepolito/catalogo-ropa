import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const KEY = "atelier_cart";

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const add = (product, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((i) => i._id === product._id);
      const max = product.stock ?? Infinity;
      if (found) {
        return prev.map((i) =>
          i._id === product._id
            ? { ...i, qty: Math.min(i.qty + qty, max) }
            : i
        );
      }
      return [...prev, {
        _id: product._id, name: product.name, price: product.price,
        image: product.image, stock: product.stock, qty: Math.min(qty, max),
      }];
    });
  };

  const remove = (id) => setItems((prev) => prev.filter((i) => i._id !== id));
  const setQty = (id, qty) =>
    setItems((prev) => prev.map((i) => (i._id === id ? { ...i, qty: Math.max(1, qty) } : i)));
  const clear = () => setItems([]);

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <CartContext.Provider value={{ items, add, remove, setQty, clear, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);