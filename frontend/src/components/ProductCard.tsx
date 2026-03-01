import React from 'react';
import { ShoppingCart, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Product } from '../backend';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  'Notebooks & Diaries': 'bg-blue-100 text-blue-700',
  'Pens & Pencils': 'bg-purple-100 text-purple-700',
  'Geometry & Math Sets': 'bg-orange-100 text-orange-700',
  'School Bags': 'bg-pink-100 text-pink-700',
  'Art Supplies': 'bg-red-100 text-red-700',
  'Erasers & Sharpeners': 'bg-teal-100 text-teal-700',
  'Math Sets': 'bg-orange-100 text-orange-700',
};

const CATEGORY_IMAGES: Record<string, string> = {
  'Notebooks & Diaries': '/assets/generated/category-notebooks.dim_400x300.png',
  'Pens & Pencils': '/assets/generated/category-pens.dim_400x300.png',
  'Geometry & Math Sets': '/assets/generated/category-geometry.dim_400x300.png',
  'School Bags': '/assets/generated/category-bags.dim_400x300.png',
  'Art Supplies': '/assets/generated/category-art.dim_400x300.png',
  'Erasers & Sharpeners': '/assets/generated/category-erasers.dim_400x300.png',
  'Math Sets': '/assets/generated/category-geometry.dim_400x300.png',
};

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const categoryColor = CATEGORY_COLORS[product.category] || 'bg-gray-100 text-gray-700';
  const categoryImage = CATEGORY_IMAGES[product.category] || '/assets/generated/category-notebooks.dim_400x300.png';
  const isOutOfStock = Number(product.stockQuantity) === 0;

  return (
    <div className="bg-card rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col group">
      {/* Product Image */}
      <div className="relative overflow-hidden bg-secondary/30 h-44">
        <img
          src={categoryImage}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center">
            <span className="bg-destructive text-destructive-foreground text-xs font-bold px-3 py-1 rounded-full">
              Out of Stock
            </span>
          </div>
        )}
        <div className="absolute top-2 right-2">
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${categoryColor}`}>
            {product.category}
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-foreground text-sm leading-tight mb-1 line-clamp-2 flex-1">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-muted-foreground text-xs mb-2 line-clamp-1">{product.description}</p>
        )}

        <div className="flex items-center justify-between mt-2">
          <div>
            <span className="text-xl font-extrabold text-primary">
              ${product.price.toFixed(2)}
            </span>
            <div className="flex items-center gap-1 mt-0.5">
              <Package className="w-3 h-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                {Number(product.stockQuantity)} left
              </span>
            </div>
          </div>

          <Button
            size="sm"
            onClick={() => onAddToCart(product)}
            disabled={isOutOfStock}
            className="bg-primary hover:bg-forest-dark text-primary-foreground rounded-xl font-semibold text-xs gap-1 px-3"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
