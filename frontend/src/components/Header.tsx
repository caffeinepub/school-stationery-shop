import React from 'react';
import { ShoppingCart, BookOpen, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ cartItemCount, onCartClick, currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-primary shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 bg-accent rounded-xl flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <BookOpen className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="font-fredoka text-2xl text-primary-foreground tracking-wide">
              Scholar Shop
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => onNavigate('home')}
              className={`font-semibold text-sm transition-colors ${
                currentPage === 'home'
                  ? 'text-accent'
                  : 'text-primary-foreground/80 hover:text-primary-foreground'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="font-semibold text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              Products
            </button>
          </nav>

          {/* Cart Button */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={onCartClick}
              className="relative text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center animate-bounce-in">
                  {cartItemCount > 99 ? '99+' : cartItemCount}
                </span>
              )}
            </Button>

            {/* Mobile menu toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-primary-foreground/20 py-3 space-y-1">
            <button
              onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-primary-foreground/90 hover:text-primary-foreground font-semibold text-sm rounded-lg hover:bg-primary-foreground/10 transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => { onCartClick(); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-primary-foreground/90 hover:text-primary-foreground font-semibold text-sm rounded-lg hover:bg-primary-foreground/10 transition-colors"
            >
              Cart ({cartItemCount})
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
