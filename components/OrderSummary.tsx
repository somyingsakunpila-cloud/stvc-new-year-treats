'use client';

import React from 'react';
import { Product } from './ProductCard';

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

  // คำนวณยอดรวมสินค้า
  const subtotal = selectedItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Conditional Logic 1: ยอดรวมตั้งแต่ 500 บาทขึ้นไป รับส่วนลด 10%
  const hasDiscount = subtotal >= 500;
  const discount = hasDiscount ? Math.round(subtotal * 0.1) : 0;

  // Conditional Logic 2: วิธีรับสินค้า (จัดส่ง +50 บาท / รับที่จุดจำหน่าย 0 บาท)
  const shippingFee = deliveryMethod === 'delivery' ? 50 : 0;

  // ยอดสุทธิ, มัดจำ 50% และยอดคงเหลือ
  const netTotal = subtotal - discount + shippingFee;
  const deposit = Math.round(netTotal * 0.5);
  const balance = netTotal - deposit;

  return (
    <div className="flex flex-col h-full bg-[#FFFDF9]">
      {/* App Bar สีแดง */}
      <div className="bg-[#C8102E] text-white px-5 py-2.5 flex items-center justify-between font-bold text-base">
        <button
          onClick={onBack}
          className="p-1 text-xl leading-none hover:opacity-80 cursor-pointer"
        >
          ←
        </button>
        <span>สรุปยอดคำสั่งซื้อ</span>
        <button
          onClick={onHome}
          className="p-1 text-lg leading-none hover:opacity-80 cursor-pointer"
        >
          🏠
        </button>
      </div>

      {/* แถบใบสนตกแต่งคริสต์มาส */}
      <div className="h-3 bg-gradient-to-r from-green-800 via-green-600 to-green-800 border-b-2 border-dashed border-amber-300 flex items-center justify-around text-[8px]">
        <span>🔴</span>
        <span>🟡</span>
        <span>🔴</span>
        <span>🟡</span>
        <span>🔴</span>
      </div>

      {/* รายการสินค้าที่สั่ง */}
      <div className="px-5 pt-4 space-y-3">
        {selectedItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border-b border-gray-100 pb-2.5"
          >
            <div className="flex items-center gap-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 rounded-xl object-cover border border-gray-100"
              />
              <div>
                <div className="font-bold text-sm text-gray-900">{item.name}</div>
                <div className="text-xs text-gray-600">
                  {item.qty} {item.unit}
                </div>
              </div>
            </div>
            <div className="font-bold text-sm text-gray-900">
              {(item.price * item.qty).toLocaleString()} บาท
            </div>
          </div>
        ))}
      </div>

      {/* ส่วนสรุปตัวเลขการคำนวณ */}
      <div className="px-5 pt-3 space-y-2 text-sm">
        <div className="flex justify-between text-gray-800 font-medium">
          <span>ยอดรวม</span>
          <span>{subtotal.toLocaleString()} บาท</span>
        </div>

        {hasDiscount && (
          <div className="flex justify-between text-green-600 font-semibold">
            <span>ส่วนลด 10%</span>
            <span>-{discount.toLocaleString()} บาท</span>
          </div>
        )}

        {shippingFee > 0 && (
          <div className="flex justify-between text-gray-800 font-medium">
            <span>ค่าจัดส่ง</span>
            <span>+{shippingFee} บาท</span>
          </div>
        )}

        {/* แถบยอดสุทธิสีชมพูอ่อนพร้อมไอคอนดาว */}
        <div className="bg-[#FADBD8] text-gray-900 px-3.5 py-2 rounded-xl flex justify-between items-center font-bold text-base my-2">
          <span className="flex items-center gap-1.5">
            <span className="text-amber-500 text-lg">⭐</span> ยอดสุทธิ
          </span>
          <span className="text-[#C8102E]">{netTotal.toLocaleString()} บาท</span>
        </div>

        <div className="border-t border-gray-200 pt-2.5 space-y-1.5 text-gray-800 font-medium">
          <div className="flex justify-between">
            <span>มัดจำ (50%)</span>
            <span>{deposit.toLocaleString()} บาท</span>
          </div>
          <div className="flex justify-between">
            <span>ยอดคงเหลือ</span>
            <span>{balance.toLocaleString()} บาท</span>
          </div>
        </div>
      </div>

      {/* ป้ายเงื่อนไขส่วนลดสีครีมส้ม */}
      <div className="mx-5 mt-4 bg-[#FDF2E9] border border-[#F5CBA7] rounded-xl p-3 flex items-center gap-2.5 text-xs text-gray-800">
        <span className="text-xl">🏷️</span>
        <span>
          {hasDiscount
            ? 'รับส่วนลด 10% เมื่อยอดรวมตั้งแต่ 500 บาทขึ้นไป'
            : `สั่งซื้อเพิ่มอีก ${(500 - subtotal).toLocaleString()} บาท เพื่อรับส่วนลด 10%`}
        </span>
      </div>

      {/* ปุ่มยืนยันคำสั่งซื้อ */}
      <div className="mt-auto p-5">
        <button
          onClick={() => onConfirm(netTotal)}
          className="w-full bg-[#C8102E] hover:bg-[#9E0B22] text-white py-3.5 rounded-2xl font-bold text-base shadow-md flex items-center justify-center gap-2 active:scale-98 transition cursor-pointer"
        >
          <span>💳</span> ยืนยันคำสั่งซื้อ
        </button>
      </div>
    </div>
  );
}
