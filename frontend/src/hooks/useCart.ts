import { useState, useCallback } from 'react';
import type { CartItem, Product } from '../backend';

export interface CartEntry {
  product: Product;
  quantity: number;
}

export function useCart() {
  const [cartEntries, setCartEntries] = useState<CartEntry[]>([]);

  const addToCart = useCallback((product: Product, quantity = 1) => {
    setCartEntries(prev => {
      const existing = prev.find(e => e.product.id === product.id);
      if (existing) {
        return prev.map(e =>
          e.product.id === product.id
            ? { ...e, quantity: e.quantity + quantity }
            : e
        );
      }
      return [...prev, { product, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCartEntries(prev => prev.filter(e => e.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCartEntries(prev => prev.filter(e => e.product.id !== productId));
      return;
    }
    setCartEntries(prev =>
      prev.map(e =>
        e.product.id === productId ? { ...e, quantity } : e
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartEntries([]);
  }, []);

  const cartTotal = cartEntries.reduce(
    (sum, e) => sum + e.product.price * e.quantity,
    0
  );

  const cartItemCount = cartEntries.reduce((sum, e) => sum + e.quantity, 0);

  const toCartItems = (): CartItem[] =>
    cartEntries.map(e => ({
      productId: e.product.id,
      name: e.product.name,
      quantity: BigInt(e.quantity),
      price: e.product.price,
      totalPrice: e.product.price * e.quantity,
    }));

  return {
    cartEntries,
    cartTotal,
    cartItemCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toCartItems,
  };
}
