import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ProductCard } from '../components/ProductCard';
import { useGetProducts } from '../hooks/useQueries';
import { useCartContext } from '../contexts/CartContext';
import type { Product } from '../backend';

const CATEGORIES = [
  { label: 'All', value: 'all', image: null },
  { label: 'Notebooks & Diaries', value: 'Notebooks & Diaries', image: '/assets/generated/category-notebooks.dim_400x300.png' },
  { label: 'Pens & Pencils', value: 'Pens & Pencils', image: '/assets/generated/category-pens.dim_400x300.png' },
  { label: 'Geometry & Math Sets', value: 'Geometry & Math Sets', image: '/assets/generated/category-geometry.dim_400x300.png' },
  { label: 'School Bags', value: 'School Bags', image: '/assets/generated/category-bags.dim_400x300.png' },
  { label: 'Art Supplies', value: 'Art Supplies', image: '/assets/generated/category-art.dim_400x300.png' },
  { label: 'Erasers & Sharpeners', value: 'Erasers & Sharpeners', image: '/assets/generated/category-erasers.dim_400x300.png' },
];

function ProductSkeleton() {
  return (
    <div className="bg-card rounded-2xl shadow-card overflow-hidden">
      <Skeleton className="h-44 w-full" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <div className="flex justify-between items-center mt-3">
          <Skeleton className="h-7 w-16" />
          <Skeleton className="h-8 w-16 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function ProductListingPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { addToCart } = useCartContext();
  const { data: products = [], isLoading, error } = useGetProducts();

  const filteredProducts = useMemo(() => {
    let result = products;
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    return result;
  }, [products, selectedCategory, searchQuery]);

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Banner */}
      <section className="relative overflow-hidden">
        <div className="w-full h-48 sm:h-64 md:h-72 relative">
          <img
            src="/assets/generated/shop-hero-banner.dim_1200x400.png"
            alt="Scholar Shop - Your School Stationery Store"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/30 flex items-center">
            <div className="px-6 sm:px-12 max-w-2xl">
              <h1 className="font-fredoka text-3xl sm:text-4xl md:text-5xl text-primary-foreground leading-tight mb-2">
                Everything for School!
              </h1>
              <p className="text-primary-foreground/90 text-sm sm:text-base font-semibold">
                Quality stationery & supplies for every student 🎒✏️
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="relative mb-6 max-w-xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="pl-10 pr-10 rounded-xl border-border bg-card font-medium"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal className="w-4 h-4 text-primary" />
            <span className="font-bold text-sm text-foreground">Filter by Category</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 border-2 ${
                  selectedCategory === cat.value
                    ? 'bg-primary text-primary-foreground border-primary shadow-md scale-105'
                    : 'bg-card text-foreground border-border hover:border-primary hover:text-primary'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Banner (when a specific category is selected) */}
        {selectedCategory !== 'all' && (
          <div className="mb-6 rounded-2xl overflow-hidden shadow-card">
            {CATEGORIES.find(c => c.value === selectedCategory)?.image && (
              <div className="relative h-32 sm:h-40">
                <img
                  src={CATEGORIES.find(c => c.value === selectedCategory)!.image!}
                  alt={selectedCategory}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/70 to-transparent flex items-center px-6">
                  <h2 className="font-fredoka text-2xl sm:text-3xl text-primary-foreground">
                    {selectedCategory}
                  </h2>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Results Count */}
        {!isLoading && (
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground font-medium">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
              {searchQuery && ` for "${searchQuery}"`}
            </p>
            {(searchQuery || selectedCategory !== 'all') && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Clear filters
              </Button>
            )}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-16">
            <p className="text-destructive font-semibold">Failed to load products. Please try again.</p>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {isLoading
            ? Array.from({ length: 10 }).map((_, i) => <ProductSkeleton key={i} />)
            : filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))
          }
        </div>

        {/* Empty State */}
        {!isLoading && filteredProducts.length === 0 && !error && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-fredoka text-2xl text-foreground mb-2">No products found</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Try adjusting your search or filter criteria
            </p>
            <Button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="bg-primary text-primary-foreground rounded-xl"
            >
              View All Products
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
