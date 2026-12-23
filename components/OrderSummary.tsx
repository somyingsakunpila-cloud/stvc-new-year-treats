'use client';

import React from 'react';
import { Product, ProductIllustration } from './ProductCard';

interface OrderSummaryProps {
  products: Product[];
  deliveryMethod: 'pickup' | 'delivery';
  onBack: () => void;
  onHome: () => void;
  onConfirm: (netTotal: number) => void;
}

export default function OrderSummary({
  products,
  deliveryMethod,
  onBack,
  onHome,
  onConfirm,
}: OrderSummaryProps) {
  const selectedItems = products.filter((p) => p.qty > 0);
  const subtotal = selectedItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Conditional Logic 1: ยอดรวมตั้งแต่ 500 บาทขึ้นไป ลด 10%
  const hasDiscount = subtotal >= 500;
  const discount = hasDiscount ? Math.round(subtotal * 0.1) : 0;

  // Conditional Logic 2: วิธีรับสินค้า (จัดส่ง +50 บาท / รับที่จุดจำหน่าย 0 บาท)
  const shippingFee = deliveryMethod === 'delivery' ? 50 : 0;

  // คำนวณยอดสุทธิ, มัดจำ 50% และยอดคงเหลือ
  const netTotal = subtotal - discount + shippingFee;
  const deposit = Math.round(netTotal * 0.5);
  const balance = netTotal - deposit;

  return (
    <div className="screen-scroll">
      <div className="app-bar">
        <button className="icon-btn" onClick={onBack} aria-label="ย้อนกลับ">
          ←
        </button>
        <span>สรุปยอดคำสั่งซื้อ</span>
        <button className="icon-btn" onClick={onHome} aria-label="กลับหน้าหลัก">
          🏠
        </button>
      </div>
      <div className="garland-strip" />

      <div className="summary-items-wrap">
        {selectedItems.map((item) => (
          <div key={item.id} className="summary-row-item">
            <div className="summary-item-left">
              <div className="summary-thumb-small">
                <ProductIllustration id={item.id} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '15px' }}>{item.name}</div>
                <div style={{ fontSize: '13px', color: '#6b7280' }}>
                  {item.qty} {item.unit}
                </div>
              </div>
            </div>
            <div style={{ fontWeight: 700, fontSize: '15px' }}>
              {(item.price * item.qty).toLocaleString()} บาท
            </div>
          </div>
        ))}
      </div>

      <div className="calc-section">
        <div className="calc-line">
          <span>ยอดรวม</span>
          <span>{subtotal.toLocaleString()} บาท</span>
        </div>

        {hasDiscount && (
          <div className="calc-line green">
            <span>ส่วนลด 10%</span>
            <span>-{discount.toLocaleString()} บาท</span>
          </div>
        )}

        {shippingFee > 0 && (
          <div className="calc-line">
            <span>ค่าจัดส่ง</span>
            <span>+{shippingFee} บาท</span>
          </div>
        )}

        <div className="net-highlight">
          <span>⭐ ยอดสุทธิ</span>
          <span>{netTotal.toLocaleString()} บาท</span>
        </div>

        <div className="calc-divider" />

        <div className="calc-line">
          <span>มัดจำ (50%)</span>
          <span>{deposit.toLocaleString()} บาท</span>
        </div>
        <div className="calc-line">
          <span>ยอดคงเหลือ</span>
          <span>{balance.toLocaleString()} บาท</span>
        </div>
      </div>

      <div className="promo-card">
        <span style={{ fontSize: '22px' }}>🏷️</span>
        <span>
          {hasDiscount
            ? 'รับส่วนลด 10% เมื่อยอดรวมตั้งแต่ 500 บาทขึ้นไป (ใช้สิทธิ์แล้ว)'
            : `สั่งซื้อเพิ่มอีก ${(500 - subtotal).toLocaleString()} บาท เพื่อรับส่วนลด 10%`}
        </span>
      </div>

      <div className="bottom-bar">
        <button className="btn-red" onClick={() => onConfirm(netTotal)}>
          💳 ยืนยันคำสั่งซื้อ
        </button>
      </div>
    </div>
  );
}
