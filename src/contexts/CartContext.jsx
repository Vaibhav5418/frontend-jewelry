import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem('cart');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const addItem = (product, quantity = 1) => {
    setItems(prev => {
      const index = prev.findIndex(p => p._id === product._id);
      if (index !== -1) {
        const updated = [...prev];
        updated[index] = { ...updated[index], quantity: (updated[index].quantity || 1) + quantity };
        return updated;
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeItem = (productId) => {
    setItems(prev => prev.filter(p => p._id !== productId));
  };

  const clear = () => setItems([]);

  const totalItems = useMemo(() => items.reduce((sum, p) => sum + (p.quantity || 1), 0), [items]);
  const totalPrice = useMemo(() => items.reduce((sum, p) => sum + (p.price || 0) * (p.quantity || 1), 0), [items]);

  const value = useMemo(() => ({ items, addItem, removeItem, clear, totalItems, totalPrice }), [items, totalItems, totalPrice]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};

export default CartContext;


