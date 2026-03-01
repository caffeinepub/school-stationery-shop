import React, { useState } from 'react';
import { CartProvider } from './contexts/CartContext';
import { useCartContext } from './contexts/CartContext';
import { Header } from './components/Header';
import { ProductListingPage } from './pages/ProductListingPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import type { CheckoutResponse } from './backend';
import { Heart } from 'lucide-react';

type Page = 'home' | 'cart' | 'checkout' | 'order-confirmation';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [orderData, setOrderData] = useState<CheckoutResponse | null>(null);
  const { cartItemCount } = useCartContext();

  const handleNavigate = (page: string, data?: unknown) => {
    if (page === 'order-confirmation' && data) {
      setOrderData(data as CheckoutResponse);
    }
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <ProductListingPage />;
      case 'cart':
        return <CartPage onNavigate={handleNavigate} />;
      case 'checkout':
        return <CheckoutPage onNavigate={handleNavigate} />;
      case 'order-confirmation':
        return <OrderConfirmationPage orderData={orderData} onNavigate={handleNavigate} />;
      default:
        return <ProductListingPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header
        cartItemCount={cartItemCount}
        onCartClick={() => handleNavigate('cart')}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      <div className="flex-1">
        {renderPage()}
      </div>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h3 className="font-fredoka text-xl mb-2">Scholar Shop</h3>
              <p className="text-primary-foreground/70 text-sm font-medium">
                Your one-stop destination for all school stationery and supplies.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wide mb-3 text-primary-foreground/80">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    onClick={() => handleNavigate('home')}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors font-medium"
                  >
                    All Products
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleNavigate('cart')}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors font-medium"
                  >
                    Shopping Cart
                  </button>
                </li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wide mb-3 text-primary-foreground/80">
                Categories
              </h4>
              <ul className="space-y-1 text-sm text-primary-foreground/70 font-medium">
                <li>Notebooks & Diaries</li>
                <li>Pens & Pencils</li>
                <li>Geometry & Math Sets</li>
                <li>School Bags</li>
                <li>Art Supplies</li>
                <li>Erasers & Sharpeners</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-primary-foreground/60">
            <p>© {new Date().getFullYear()} Scholar Shop. All rights reserved.</p>
            <p className="flex items-center gap-1 font-medium">
              Built with{' '}
              <Heart className="w-3.5 h-3.5 text-accent fill-accent" />{' '}
              using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'scholar-shop')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-golden-light underline underline-offset-2 transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
