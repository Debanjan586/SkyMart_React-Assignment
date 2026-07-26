import { createContext, useContext, useEffect, useState } from 'react';
import { readJSON, writeJSON, KEYS } from '../utils/storage';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const email = user?.email || null;

  const [cart, setCart] = useState([]);
  const [saved, setSaved] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [flashId, setFlashId] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => {
    setCart(readJSON(KEYS.CART(email), []));
    setSaved(readJSON(KEYS.SAVED(email), []));
  }, [email]);

  useEffect(() => writeJSON(KEYS.CART(email), cart), [cart, email]);
  useEffect(() => writeJSON(KEYS.SAVED(email), saved), [saved, email]);

  function addToCart(product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      const next = existing
        ? prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...product, qty: 1 }];
      if (next.length >= 5 && prev.length < 5) setDrawerOpen(true);
      return next;
    });
    setFlashId(product.id);
    window.setTimeout(() => setFlashId((cur) => (cur === product.id ? null : cur)), 700);
  }

  function updateQty(id, qty) {
    if (qty < 1) return removeFromCart(id);
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  function saveForLater(id) {
    setCart((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) setSaved((s) => [...s, item]);
      return prev.filter((i) => i.id !== id);
    });
  }

  function moveBackToCart(id) {
    setSaved((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) setCart((c) => [...c, item]);
      return prev.filter((i) => i.id !== id);
    });
  }

  function getQty(id) {
    return cart.find((i) => i.id === id)?.qty || 0;
  }

  function placeOrder(items) {
    const orderTotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    setLastOrder({
      id: 'ORD' + Math.floor(Math.random() * 900000 + 100000),
      items,
      total: orderTotal,
      placedAt: new Date().toISOString(),
    });
    setCart((prev) => prev.filter((i) => !items.some((b) => b.id === i.id)));
  }

  function clearLastOrder() {
    setLastOrder(null);
  }

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart, saved, cartCount, drawerOpen, setDrawerOpen, flashId,
        addToCart, updateQty, removeFromCart, saveForLater, moveBackToCart,
        getQty, placeOrder, lastOrder, clearLastOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
