'use client';

import React from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  qty: number;
  image: string;
}

interface ProductCardProps {
  product: Product;
  onUpdateQty: (id: string, newQty: number) => void;
}

export default function ProductCard({ product, onUpdateQty }: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl p-3 flex items-center gap-3.5 shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-gray-100">
      <img
        src={product.image}
        alt={product.name}
        className="w-[84px] h-[84px] rounded-xl object-cover bg-rose-50 shrink-0"
      />
      <div className="flex-1">
        <h3 className="font-bold text-gray-900 text-base leading-snug">
          {product.name}
        </h3>
        <p className="text-xs text-gray-600 font-medium mb-2.5">
          {product.price.toLocaleString()} บาท/{product.unit}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onUpdateQty(product.id, Math.max(0, product.qty - 1))}
            className="w-7 h-7 rounded-lg bg-[#C8102E] hover:bg-[#9E0B22] text-white font-bold flex items-center justify-center active:scale-90 transition cursor-pointer"
          >
            -
          </button>

          <input
            type="number"
            min={0}
            value={product.qty}
            onChange={(e) =>
              onUpdateQty(product.id, Math.max(0, parseInt(e.target.value) || 0))
            }
            className="w-10 h-7 text-center text-sm font-bold text-gray-900 bg-transparent focus:outline-none focus:bg-gray-100 rounded"
          />

          <button
            type="button"
            onClick={() => onUpdateQty(product.id, product.qty + 1)}
            className="w-7 h-7 rounded-lg bg-[#C8102E] hover:bg-[#9E0B22] text-white font-bold flex items-center justify-center active:scale-90 transition cursor-pointer"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
