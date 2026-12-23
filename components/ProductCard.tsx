'use client';

import React from 'react';

export interface Product {
  id: 'cake' | 'cookie';
  name: string;
  price: number;
  unit: string;
  qty: number;
}

// คอมโพเนนต์วาดภาพสินค้าแบบ Inline SVG (แสดงผล 100% ไม่มีลิงก์เสีย)
export function ProductIllustration({ id }: { id: 'cake' | 'cookie' }) {
  if (id === 'cake') {
    return (
      <svg viewBox="0 0 200 200" width="100%" height="100%">
        <rect width="200" height="200" fill="#FFF0F3" />
        <ellipse cx="100" cy="160" rx="68" ry="15" fill="#E5E7EB" />
        <path d="M44 96 h112 v52 a12 12 0 0 1 -12 12 h-88 a12 12 0 0 1 -12 -12 z" fill="#FDE68A" />
        <path d="M44 96 q14 16 28 0 q14 16 28 0 q14 16 28 0 q14 16 28 0 v-12 h-112 z" fill="#FFFFFF" />
        <ellipse cx="100" cy="84" rx="56" ry="15" fill="#FEF3C7" />
        <circle cx="74" cy="78" r="11" fill="#DC2626" />
        <circle cx="100" cy="74" r="12" fill="#EF4444" />
        <circle cx="126" cy="78" r="11" fill="#DC2626" />
        <path d="M96 62 q6 -10 15 -5" stroke="#16A34A" strokeWidth="5" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      <rect width="200" height="200" fill="#FEF3C7" />
      <circle cx="76" cy="118" r="40" fill="#D97706" />
      <circle cx="76" cy="118" r="33" fill="#F59E0B" />
      <circle cx="64" cy="108" r="4.5" fill="#78350F" />
      <circle cx="88" cy="105" r="5" fill="#78350F" />
      <circle cx="74" cy="130" r="4.5" fill="#78350F" />
      <circle cx="128" cy="96" r="40" fill="#B45309" />
      <circle cx="128" cy="96" r="33" fill="#FBBF24" />
      <circle cx="116" cy="86" r="4.5" fill="#78350F" />
      <circle cx="138" cy="90" r="4.5" fill="#78350F" />
      <circle cx="126" cy="110" r="5" fill="#78350F" />
    </svg>
  );
}

interface ProductCardProps {
  product: Product;
  onUpdateQty: (id: 'cake' | 'cookie', rawValue: number) => void;
}

export default function ProductCard({ product, onUpdateQty }: ProductCardProps) {
  return (
    <div className="product-card">
      <div className="product-graphic">
        <ProductIllustration id={product.id} />
      </div>

      <div className="product-details">
        <div className="product-name">{product.name}</div>
        <div className="product-price">
          {product.price.toLocaleString()} บาท/{product.unit}
        </div>

        <div className="qty-controls">
          <button
            type="button"
            aria-label={`ลดจำนวน${product.name}`}
            className="qty-btn"
            onClick={() => onUpdateQty(product.id, product.qty - 1)}
          >
            -
          </button>

          <input
            type="number"
            aria-label={`จำนวน${product.name}`}
            className="qty-input"
            value={product.qty}
            onChange={(e) => {
              const val = e.target.value === '' ? 0 : parseInt(e.target.value, 10);
              onUpdateQty(product.id, isNaN(val) ? 0 : val);
            }}
          />

          <button
            type="button"
            aria-label={`เพิ่มจำนวน${product.name}`}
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
