'use client';

import React, { useState } from 'react';
import ProductCard, { Product } from '../components/ProductCard';
import OrderSummary from '../components/OrderSummary';

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'cake',
    name: 'เค้กเนยสด',
    price: 250,
    unit: 'ชิ้น',
    qty: 2,
    image: 'https://unsplash.com',
  },
  {
    id: 'cookie',
    name: 'คุกกี้เนย',
    price: 120,
    unit: 'กล่อง',
    qty: 1,
    image: 'https://unsplash.com',
  },
];

export default function HomePage() {
  const [screen, setScreen] = useState<1 | 2 | 3>(1);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>('pickup');
  const [error, setError] = useState<string>('');
  const [orderNumber, setOrderNumber] = useState<number>(1);
  const [finalTotal, setFinalTotal] = useState<number>(0);

  const handleUpdateQty = (id: string, newQty: number) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: newQty } : item))
    );
    setError('');
  };

  const handleNextToSummary = () => {
    const totalQty = products.reduce((sum, item) => sum + item.qty, 0);
    if (totalQty === 0) {
      setError('กรุณาเลือกสินค้าอย่างน้อย 1 รายการ');
      return;
    }
    setScreen(2);
  };

  const handleConfirmOrder = (netTotal: number) => {
    setFinalTotal(netTotal);
    setScreen(3);
  };

  const handleResetHome = () => {
    setOrderNumber((prev) => prev + 1);
    setProducts(INITIAL_PRODUCTS.map((p) => ({ ...p, qty: 0 })));
    setDeliveryMethod('pickup');
    setScreen(1);
  };

  const formattedOrderId = `NYT2026${String(orderNumber).padStart(3, '0')}`;

  return (
    /* เฟรมมือถือขนาด 390x844 px */
    <main className="w-[390px] h-[844px] bg-[#FFFDF9] rounded-[42px] border-[10px] border-gray-900 shadow-2xl overflow-hidden flex flex-col relative">
      {/* Status Bar */}
      <div
        className={`h-9 px-6 pt-2 flex justify-between items-center text-xs font-bold shrink-0 ${
          screen === 2 ? 'bg-[#C8102E] text-white' : 'text-gray-900'
        }`}
      >
        <span>9:41</span>
        <div className="flex items-center gap-1.5 text-[11px]">
          <span>•••</span>
          <span>WiFi</span>
          <span>🔋</span>
        </div>
      </div>

      {/* ================= หน้า 1: ORDER FORM ================= */}
      {screen === 1 && (
        <div className="flex flex-col flex-1 overflow-y-auto relative">
          {/* Header ปีใหม่ */}
          <div className="text-center pt-3 pb-2 px-5 relative">
            <span className="absolute left-3 top-2 text-2xl opacity-80">🎄</span>
            <span className="absolute right-3 top-4 text-3xl opacity-80">🎄</span>
            <div className="text-xl mb-0.5">🎅</div>
            <h1 className="text-[26px] font-extrabold text-[#C8102E] leading-tight tracking-tight">
              STVC
              <br />
              New Year Treats
            </h1>
            <p className="text-[11px] font-medium text-gray-700 mt-1">
              Sweet New Year, Happy Together <span className="text-[#C8102E]">❤️</span>
            </p>
          </div>

          {/* แถบหัวข้อสีแดง */}
          <div className="bg-[#C8102E] text-white mx-5 my-2 px-4 py-2.5 rounded-2xl font-bold text-base flex items-center gap-2.5 shadow-sm">
            <span className="bg-white/20 p-1 rounded-lg text-sm">🧁</span>
            <span>เลือกสินค้าของเรา</span>
          </div>

          {/* รายการสินค้า */}
          <div className="px-5 space-y-3 mt-1">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onUpdateQty={handleUpdateQty}
              />
            ))}
          </div>

          {/* วิธีรับสินค้า */}
          <div className="px-5 mt-5">
            <h4 className="font-bold text-sm text-gray-900 mb-2.5 flex items-center gap-1.5">
              <span>🚚</span> วิธีรับสินค้า
            </h4>
            <div className="flex items-center justify-between px-1 text-sm">
              <label className="flex items-center gap-2 cursor-pointer font-medium text-gray-800">
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === 'pickup'}
                  onChange={() => setDeliveryMethod('pickup')}
                  className="accent-[#C8102E] w-4 h-4 cursor-pointer"
                />
                รับที่จุดจำหน่าย
              </label>

              <label className="flex items-center gap-2 cursor-pointer font-medium text-gray-800">
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === 'delivery'}
                  onChange={() => setDeliveryMethod('delivery')}
                  className="accent-[#C8102E] w-4 h-4 cursor-pointer"
                />
                จัดส่ง <span className="text-lg">🚚</span>
              </label>
            </div>
          </div>

          {/* ปุ่มถัดไป + ของขวัญตกแต่งมุมขวาล่าง */}
          <div className="mt-auto p-5 pb-7 relative">
            {error && (
              <p className="text-center text-xs text-[#C8102E] font-semibold mb-2">
                {error}
              </p>
            )}
            <button
              onClick={handleNextToSummary}
              className="w-[82%] bg-[#C8102E] hover:bg-[#9E0B22] text-white py-3.5 rounded-2xl font-bold text-base shadow-md flex items-center justify-center gap-2 active:scale-98 transition cursor-pointer"
            >
              <span>ถัดไป</span>
              <span>➔</span>
            </button>
            <span className="absolute right-3 bottom-4 text-4xl pointer-events-none">
              🎁
            </span>
          </div>
        </div>
      )}

      {/* ================= หน้า 2: SUMMARY & PAYMENT ================= */}
      {screen === 2 && (
        <div className="flex-1 overflow-hidden">
          <OrderSummary
            products={products}
            deliveryMethod={deliveryMethod}
            onBack={() => setScreen(1)}
            onHome={handleResetHome}
            onConfirm={handleConfirmOrder}
          />
        </div>
      )}

      {/* ================= หน้า 3: CONFIRMATION ================= */}
      {screen === 3 && (
        <div className="flex flex-col flex-1 p-5 text-center items-center overflow-y-auto relative">
          {/* ลูกโป่งตกแต่งด้านบน */}
          <span className="absolute left-4 top-2 text-3xl opacity-85">🎈</span>
          <span className="absolute right-4 top-2 text-3xl opacity-85">🎈</span>

          {/* วงกลมเครื่องหมายถูกสีเขียว */}
          <div className="w-20 h-20 rounded-full bg-[#389E3C] text-white flex items-center justify-center text-4xl font-bold shadow-md mt-2 mb-3">
            ✓
          </div>

          <h2 className="text-[28px] font-extrabold text-[#2E7D32] mb-3">
            สั่งซื้อสำเร็จ!
          </h2>

          {/* กล่องรหัสคำสั่งซื้อสีเขียวอ่อน */}
          <div className="w-full bg-[#D4EDDA] border border-[#C3E6CB] rounded-2xl py-3 px-4 mb-4">
            <div className="font-bold text-gray-900 text-base">
              รหัสคำสั่งซื้อ : {formattedOrderId}
            </div>
            <div className="text-xs font-medium text-gray-700 mt-0.5">
              สถานะ : รอการยืนยัน
            </div>
          </div>

          {/* รายละเอียดสินค้า + รูปเค้ก */}
          <div className="w-full flex items-center justify-between px-1 mb-4 text-left">
            <div>
              <h4 className="font-bold text-sm text-gray-900 mb-1">
                รายละเอียดสินค้า
              </h4>
              <div className="text-xs text-gray-800 space-y-0.5 font-medium">
                {products
                  .filter((p) => p.qty > 0)
                  .map((p) => (
                    <p key={p.id}>
                      {p.name} {p.qty} {p.unit}
                    </p>
                  ))}
                <p className="text-[11px] text-gray-500 pt-1">
                  ({deliveryMethod === 'pickup' ? 'รับที่จุดจำหน่าย' : 'จัดส่ง +50 บาท'})
                </p>
              </div>
            </div>
            <img
              src="https://unsplash.com"
              alt="Cake"
              className="w-24 h-20 rounded-2xl object-cover shadow-sm"
            />
          </div>

          {/* กล่องยอดชำระทั้งหมดสีชมพูอ่อน */}
          <div className="w-full bg-[#FADBD8] rounded-2xl py-3.5 px-4 mb-4">
            <span className="text-xs font-bold text-gray-900 block">
              ยอดชำระทั้งหมด
            </span>
            <strong className="text-[26px] font-extrabold text-[#C8102E]">
              {finalTotal.toLocaleString()} บาท
            </strong>
          </div>

          {/* ปุ่มกลับหน้าหลัก + ตุ๊กตาหิมะตกแต่ง */}
          <div className="mt-auto w-full pb-2 relative flex items-center justify-center">
            <span className="absolute left-0 bottom-0 text-3xl pointer-events-none">
              🎄
            </span>
            <button
              onClick={handleResetHome}
              className="w-[75%] bg-[#C8102E] hover:bg-[#9E0B22] text-white py-3.5 rounded-2xl font-bold text-base shadow-md flex items-center justify-center gap-2 active:scale-98 transition cursor-pointer z-10"
            >
              <span>🏠</span> กลับหน้าหลัก
            </button>
            <span className="absolute right-0 bottom-0 text-4xl pointer-events-none">
              ⛄
            </span>
          </div>
        </div>
      )}
    </main>
  );
}
