import React from 'react';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useCartContext } from '../contexts/CartContext';

interface CartPageProps {
  onNavigate: (page: string) => void;
}

export function CartPage({ onNavigate }: CartPageProps) {
  const { cartEntries, cartTotal, removeFromCart, updateQuantity } = useCartContext();

  if (cartEntries.length === 0) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="font-fredoka text-3xl text-foreground mb-3">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6 font-medium">
            Add some school supplies to get started!
          </p>
          <Button
            onClick={() => onNavigate('home')}
            className="bg-primary text-primary-foreground rounded-xl font-bold px-8"
          >
            Shop Now
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-fredoka text-3xl sm:text-4xl text-foreground flex items-center gap-3">
            <ShoppingBag className="w-8 h-8 text-primary" />
            Shopping Cart
          </h1>
          <p className="text-muted-foreground mt-1 font-medium">
            {cartEntries.length} item{cartEntries.length !== 1 ? 's' : ''} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartEntries.map(entry => (
              <div
                key={entry.product.id}
                className="bg-card rounded-2xl shadow-card p-4 flex gap-4 items-start"
              >
                {/* Product Image */}
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-secondary/30">
                  <img
                    src={`/assets/generated/category-${entry.product.category.toLowerCase().replace(/[^a-z]/g, '-').replace(/-+/g, '-').replace(/-$/, '')}.dim_400x300.png`}
                    alt={entry.product.name}
                    className="w-full h-full object-cover"
                    onError={e => {
                      (e.target as HTMLImageElement).src = '/assets/generated/category-notebooks.dim_400x300.png';
                    }}
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-foreground text-sm leading-tight mb-1 line-clamp-2">
                    {entry.product.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-3">{entry.product.category}</p>

                  <div className="flex items-center justify-between flex-wrap gap-2">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 bg-secondary/50 rounded-xl p-1">
                      <button
                        onClick={() => updateQuantity(entry.product.id, entry.quantity - 1)}
                        className="w-7 h-7 rounded-lg bg-card flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors shadow-xs"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center font-bold text-sm">{entry.quantity}</span>
                      <button
                        onClick={() => updateQuantity(entry.product.id, entry.quantity + 1)}
                        disabled={entry.quantity >= Number(entry.product.stockQuantity)}
                        className="w-7 h-7 rounded-lg bg-card flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors shadow-xs disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Price & Remove */}
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="font-extrabold text-primary text-base">
                          ${(entry.product.price * entry.quantity).toFixed(2)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          ${entry.product.price.toFixed(2)} each
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(entry.product.id)}
                        className="w-8 h-8 rounded-xl flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-2xl shadow-card p-6 sticky top-24">
              <h2 className="font-fredoka text-xl text-foreground mb-4">Order Summary</h2>

              <div className="space-y-3 mb-4">
                {cartEntries.map(entry => (
                  <div key={entry.product.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground truncate mr-2 flex-1">
                      {entry.product.name} × {entry.quantity}
                    </span>
                    <span className="font-semibold text-foreground flex-shrink-0">
                      ${(entry.product.price * entry.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-foreground">Total</span>
                <span className="font-extrabold text-2xl text-primary">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>

              <Button
                onClick={() => onNavigate('checkout')}
                className="w-full bg-primary hover:bg-forest-dark text-primary-foreground rounded-xl font-bold py-3 text-base gap-2"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </Button>

              <Button
                variant="ghost"
                onClick={() => onNavigate('home')}
                className="w-full mt-3 text-muted-foreground hover:text-foreground rounded-xl font-semibold"
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
