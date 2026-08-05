import React, { useState } from 'react';
import { PRODUCTS } from '../data/mockData';
import { ShoppingBag } from 'lucide-react';
import type { ShopProduct } from '../types/studio';

interface ShopViewProps {
  onAddToCart: (product: ShopProduct) => void;
}

export const ShopView: React.FC<ShopViewProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'Grip Tech', 'Aerial Fabrics', 'Apparel', 'Accessories'];

  const filtered = selectedCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono tracking-[0.25em] text-[#C5A059] uppercase font-semibold">
          KINETIC ATELIER & MERCHANDISE
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl uppercase tracking-wider text-[#121316]">
          STUDIO APPAREL & GRIP TECH
        </h1>
        <p className="text-sm text-[#4A5568]">
          Engineered for performance, movement durability, and tactile precision.
        </p>

        {/* Category Pills */}
        <div className="flex flex-wrap justify-center gap-2 pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs font-medium uppercase tracking-wider px-5 py-2.5 rounded-full transition-all ${
                selectedCategory === cat
                  ? 'bg-[#121316] text-[#FAF8F5]'
                  : 'bg-white border border-[#EBE6DD] text-[#8C857B] hover:text-[#121316]'
              }`}
            >
              {cat === 'all' ? 'All Products' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filtered.map((prod) => (
          <div
            key={prod.id}
            className="bg-white rounded-3xl overflow-hidden border border-[#EBE6DD] luxury-card-shadow luxury-card-hover flex flex-col justify-between"
          >
            <div>
              <div className="aspect-square relative overflow-hidden bg-[#F5F2EC]">
                <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                {prod.isNew && (
                  <span className="absolute top-4 left-4 bg-[#C5A059] text-white text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase">
                    NEW ARRIVAL
                  </span>
                )}
              </div>

              <div className="p-6 space-y-2">
                <div className="flex justify-between items-center text-xs font-mono text-[#8C857B]">
                  <span>{prod.category}</span>
                  <span className="flex items-center gap-1 text-[#C5A059]">★ {prod.rating}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#121316]">{prod.name}</h3>
                <p className="text-xs text-[#8C857B] line-clamp-2">{prod.description}</p>
                <div className="font-mono text-lg font-bold text-[#121316] pt-1">
                  ${prod.price} AUD
                </div>
              </div>
            </div>

            <div className="p-6 pt-0">
              <button
                onClick={() => onAddToCart(prod)}
                className="w-full bg-[#121316] hover:bg-[#5F6450] text-white text-xs uppercase tracking-widest py-3.5 rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 text-[#C5A059]" />
                ADD TO BAG
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
