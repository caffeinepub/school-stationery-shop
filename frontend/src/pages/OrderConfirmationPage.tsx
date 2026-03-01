import React from 'react';
import { CheckCircle2, ShoppingBag, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { CheckoutResponse } from '../backend';

interface OrderConfirmationPageProps {
  orderData: CheckoutResponse | null;
  onNavigate: (page: string) => void;
}

export function OrderConfirmationPage({ orderData, onNavigate }: OrderConfirmationPageProps) {
  if (!orderData) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="font-fredoka text-2xl text-foreground mb-3">No order found</h2>
          <Button onClick={() => onNavigate('home')} className="bg-primary text-primary-foreground rounded-xl">
            Go Shopping
          </Button>
        </div>
      </main>
    );
  }

  const orderDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Header */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-in">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-fredoka text-3xl sm:text-4xl text-foreground mb-2">
            Order Placed! 🎉
          </h1>
          <p className="text-muted-foreground font-medium">
            Thank you for shopping at Scholar Shop. Your order is confirmed!
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-card rounded-2xl shadow-card overflow-hidden mb-6">
          <div className="bg-primary/5 border-b border-border p-6">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-1">Order ID</p>
                <p className="font-bold text-foreground text-sm font-mono break-all">{orderData.orderId}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-1">Date</p>
                <p className="font-semibold text-foreground text-sm">{orderDate}</p>
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="p-6">
            <h2 className="font-fredoka text-lg text-foreground mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" />
              Items Ordered
            </h2>
            <div className="space-y-3">
              {orderData.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-sm">
                  <div className="flex-1 min-w-0 mr-4">
                    <p className="font-semibold text-foreground line-clamp-1">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      ${item.price.toFixed(2)} × {Number(item.quantity)}
                    </p>
                  </div>
                  <span className="font-bold text-foreground flex-shrink-0">
                    ${item.totalPrice.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            <div className="flex justify-between items-center">
              <span className="font-bold text-foreground">Total Paid</span>
              <span className="font-extrabold text-2xl text-primary">
                ${orderData.total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button
            onClick={() => onNavigate('home')}
            className="w-full bg-primary hover:bg-forest-dark text-primary-foreground rounded-xl font-bold py-3 text-base gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            Continue Shopping
          </Button>
        </div>
      </div>
    </main>
  );
}
