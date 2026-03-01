import React, { createContext, useContext, type ReactNode } from 'react';
import { useCart, type CartEntry } from '../hooks/useCart';
import type { CartItem, Product } from '../backend';

interface CartContextValue {
  cartEntries: CartEntry[];
  cartTotal: number;
  cartItemCount: number;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toCartItems: () => CartItem[];
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useCart();
  return <CartContext.Provider value={cart}>{children}</CartContext.Provider>;
}

export function useCartContext() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCartContext must be used within CartProvider');
  return ctx;
}
