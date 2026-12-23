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
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-thumb" />
      <div className="product-details">
        <div className="product-name">{product.name}</div>
        <div className="product-price">
          {product.price.toLocaleString()} บาท/{product.unit}
        </div>
        <div className="qty-controls">
          <button
            type="button"
            className="qty-btn"
            onClick={() => onUpdateQty(product.id, Math.max(0, product.qty - 1))}
          >
            -
          </button>
          <input
            type="number"
            min={0}
            className="qty-input"
            value={product.qty}
            onChange={(e) =>
              onUpdateQty(product.id, Math.max(0, parseInt(e.target.value) || 0))
            }
          />
          <button
            type="button"
            className="qty-btn"
            onClick={() => onUpdateQty(product.id, product.qty + 1)}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
