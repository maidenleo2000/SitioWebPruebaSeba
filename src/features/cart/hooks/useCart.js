import { useState, useCallback } from 'react';

export function useCart() {
  const [cart, setCart] = useState([]);
  const [shippingCost, setShippingCost] = useState(0);

  const subtotal = cart.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  const total = subtotal + shippingCost;

  const addToCart = useCallback((product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, cantidad: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setShippingCost(0);
  }, []);

  const updateShipping = useCallback((cost) => {
    setShippingCost(cost);
  }, []);

  return {
    cart,
    subtotal,
    shippingCost,
    total,
    addToCart,
    removeFromCart,
    clearCart,
    updateShipping,
  };
}
