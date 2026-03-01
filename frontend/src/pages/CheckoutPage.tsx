import React from 'react';
import { ArrowLeft, ShieldCheck, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useCartContext } from '../contexts/CartContext';
import { useCheckout } from '../hooks/useQueries';
import type { CheckoutResponse } from '../backend';

interface CheckoutPageProps {
  onNavigate: (page: string, data?: unknown) => void;
}

export function CheckoutPage({ onNavigate }: CheckoutPageProps) {
  const { cartEntries, cartTotal, toCartItems, clearCart } = useCartContext();
  const checkoutMutation = useCheckout();

  const handlePlaceOrder = async () => {
    const cartItems = toCartItems();
    try {
      const result = await checkoutMutation.mutateAsync(cartItems);
      clearCart();
      onNavigate('order-confirmation', result);
    } catch {
      // Error handled by mutation state
    }
  };

  if (cartEntries.length === 0) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="font-fredoka text-2xl text-foreground mb-3">Nothing to checkout</h2>
          <Button onClick={() => onNavigate('home')} className="bg-primary text-primary-foreground rounded-xl">
            Go Shopping
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => onNavigate('cart')}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground font-semibold text-sm mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Cart
          </button>
          <h1 className="font-fredoka text-3xl sm:text-4xl text-foreground">Checkout</h1>
          <p className="text-muted-foreground mt-1 font-medium">Review your order before placing it</p>
        </div>

        <div className="bg-card rounded-2xl shadow-card overflow-hidden mb-6">
          {/* Order Items */}
          <div className="p-6">
            <h2 className="font-fredoka text-xl text-foreground mb-4">Order Items</h2>
            <div className="space-y-4">
              {cartEntries.map(entry => (
                <div key={entry.product.id} className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-secondary/30">
                    <img
                      src={`/assets/generated/category-${entry.product.category.toLowerCase().replace(/[^a-z]/g, '-').replace(/-+/g, '-').replace(/-$/, '')}.dim_400x300.png`}
                      alt={entry.product.name}
                      className="w-full h-full object-cover"
                      onError={e => {
                        (e.target as HTMLImageElement).src = '/assets/generated/category-notebooks.dim_400x300.png';
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground text-sm line-clamp-1">{entry.product.name}</p>
                    <p className="text-xs text-muted-foreground">
                      ${entry.product.price.toFixed(2)} × {entry.quantity}
                    </p>
                  </div>
                  <span className="font-bold text-foreground flex-shrink-0">
                    ${(entry.product.price * entry.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Total */}
          <div className="p-6">
            <div className="flex justify-between items-center">
              <span className="font-bold text-foreground text-lg">Grand Total</span>
              <span className="font-extrabold text-3xl text-primary">${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {checkoutMutation.isError && (
          <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 mb-6">
            <p className="text-destructive font-semibold text-sm">
              {checkoutMutation.error instanceof Error
                ? checkoutMutation.error.message
                : 'Something went wrong. Please try again.'}
            </p>
          </div>
        )}

        {/* Place Order Button */}
        <div className="bg-card rounded-2xl shadow-card p-6">
          <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>Your order is secured and processed safely</span>
          </div>
          <Button
            onClick={handlePlaceOrder}
            disabled={checkoutMutation.isPending}
            className="w-full bg-primary hover:bg-forest-dark text-primary-foreground rounded-xl font-bold py-4 text-lg gap-2"
          >
            {checkoutMutation.isPending ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Placing Order...
              </>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5" />
                Place Order — ${cartTotal.toFixed(2)}
              </>
            )}
          </Button>
        </div>
      </div>
    </main>
  );
}
