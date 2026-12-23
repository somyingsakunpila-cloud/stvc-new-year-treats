'use client';

import React, { useState } from 'react';
import ProductCard, { Product } from '../components/ProductCard';
import OrderSummary from '../components/OrderSummary';

// ภาพ SVG เค้กเนยสดและคุกกี้เนย (ฝังในโค้ด โหลดติด 100% ทุกเครื่อง)
const CAKE_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://w3.org" viewBox="0 0 200 200">
    <rect width="200" height="200" rx="24" fill="#FFF0F3"/>
    <ellipse cx="100" cy="158" rx="68" ry="16" fill="#E5E7EB"/>
    <path d="M44 95 h112 v52 a12 12 0 0 1 -12 12 h-88 a12 12 0 0 1 -12 -12 z" fill="#FDE68A"/>
    <path d="M44 95 q14 16 28 0 q14 16 28 0 q14 16 28 0 q14 16 28 0 v-12 h-112 z" fill="#FFFFFF"/>
    <ellipse cx="100" cy="83" rx="56" ry="15" fill="#FEF3C7"/>
    <circle cx="75" cy="78" r="10" fill="#DC2626"/>
    <circle cx="100" cy="75" r="11" fill="#EF4444"/>
    <circle cx="125" cy="78" r="10" fill="#DC2626"/>
    <path d="M96 64 q6 -10 14 -6" stroke="#16A34A" stroke-width="4" fill="none" stroke-linecap="round"/>
  </svg>`
)}`;

const COOKIE_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://w3.org" viewBox="0 0 200 200">
    <rect width="200" height="200" rx="24" fill="#FEF3C7"/>
    <circle cx="78" cy="115" r="38" fill="#D97706"/>
    <circle cx="78" cy="115" r="32" fill="#F59E0B"/>
    <circle cx="66" cy="105" r="4" fill="#78350F"/>
    <circle cx="88" cy="102" r="5" fill="#78350F"/>
    <circle cx="75" cy="126" r="4.5" fill="#78350F"/>
    <circle cx="126" cy="100" r="38" fill="#B45309"/>
    <circle cx="126" cy="100" r="32" fill="#FBBF24"/>
    <circle cx="115" cy="90" r="4.5" fill="#78350F"/>
    <circle cx="136" cy="94" r="4" fill="#78350F"/>
    <circle cx="124" cy="112" r="5" fill="#78350F"/>
  </svg>`
)}`;

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'cake',
    name: 'เค้กเนยสด',
    price: 250,
    unit: 'ชิ้น',
    qty: 2,
    image: CAKE_IMAGE,
  },
  {
    id: 'cookie',
    name: 'คุกกี้เนย',
    price: 120,
    unit: 'กล่อง',
    qty: 1,
    image: COOKIE_IMAGE,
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
    <main className="phone-frame">
      {/* Status Bar */}
      <div className={`status-bar ${screen === 2 ? 'red' : ''}`}>
        <span>9:41</span>
        <span>📶 📡 🔋</span>
      </div>

      {/* ================= หน้า 1: ORDER FORM ================= */}
      {screen === 1 && (
        <div className="screen-scroll">
          <div className="s1-header">
            <span style={{ position: 'absolute', left: 16, top: 10, fontSize: 26 }}>🎄</span>
            <span style={{ position: 'absolute', right: 16, top: 16, fontSize: 30 }}>🎄</span>
            <div style={{ fontSize: 22, marginBottom: 2 }}>🎅</div>
            <h1 className="s1-title">
              STVC
              <br />
              New Year Treats
            </h1>
            <p className="s1-sub">Sweet New Year, Happy Together ❤️</p>
          </div>

          <div className="red-banner">
            <span>🧁</span>
            <span>เลือกสินค้าของเรา</span>
          </div>

          <div className="product-list">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onUpdateQty={handleUpdateQty}
              />
            ))}
          </div>

          <div className="delivery-section">
            <div className="delivery-heading">🚚 วิธีรับสินค้า</div>
            <div className="delivery-row">
              <label className="radio-option">
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === 'pickup'}
                  onChange={() => setDeliveryMethod('pickup')}
                />
                รับที่จุดจำหน่าย
              </label>

              <label className="radio-option">
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === 'delivery'}
                  onChange={() => setDeliveryMethod('delivery')}
                />
                จัดส่ง 🚚
              </label>
            </div>
          </div>

          <div className="bottom-bar">
            {error && <div className="error-text">{error}</div>}
            <button
              className="btn-red"
              style={{ width: '82%' }}
              onClick={handleNextToSummary}
            >
              ถัดไป ➔
            </button>
            <span
              style={{
                position: 'absolute',
                right: 16,
                bottom: 20,
                fontSize: 40,
                pointerEvents: 'none',
              }}
            >
              🎁
            </span>
          </div>
        </div>
      )}

      {/* ================= หน้า 2: SUMMARY & PAYMENT ================= */}
      {screen === 2 && (
        <OrderSummary
          products={products}
          deliveryMethod={deliveryMethod}
          onBack={() => setScreen(1)}
          onHome={handleResetHome}
          onConfirm={handleConfirmOrder}
        />
      )}

      {/* ================= หน้า 3: CONFIRMATION ================= */}
      {screen === 3 && (
        <div className="screen-scroll">
          <div className="confirm-wrap">
            <span style={{ position: 'absolute', left: 16, top: 8, fontSize: 30 }}>🎈</span>
            <span style={{ position: 'absolute', right: 16, top: 8, fontSize: 30 }}>🎈</span>

            <div className="success-badge">✓</div>
            <h2 className="success-heading">สั่งซื้อสำเร็จ!</h2>

            <div className="order-code-card">
              <div className="code">รหัสคำสั่งซื้อ : {formattedOrderId}</div>
              <div className="status">สถานะ : รอการยืนยัน</div>
            </div>

            <div className="confirm-info-row">
              <div>
                <h4>รายละเอียดสินค้า</h4>
                {products
                  .filter((p) => p.qty > 0)
                  .map((p) => (
                    <p key={p.id}>
                      {p.name} {p.qty} {p.unit}
                    </p>
                  ))}
                <p style={{ fontSize: 12, color: '#6b7280', marginTop: 4 }}>
                  ({deliveryMethod === 'pickup' ? 'รับที่จุดจำหน่าย' : 'จัดส่ง +50 บาท'})
                </p>
              </div>
              <img src={CAKE_IMAGE} alt="เค้กเนยสด" className="confirm-cake-img" />
            </div>

            <div className="total-pink-card">
              <span>ยอดชำระทั้งหมด</span>
              <strong>{finalTotal.toLocaleString()} บาท</strong>
            </div>

            <div
              className="bottom-bar"
              style={{
                padding: '0 0 8px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <span style={{ position: 'absolute', left: 0, bottom: 0, fontSize: 32 }}>
                🎄
              </span>
              <button
                className="btn-red"
                style={{ width: '74%' }}
                onClick={handleResetHome}
              >
                🏠 กลับหน้าหลัก
              </button>
              <span style={{ position: 'absolute', right: 0, bottom: 0, fontSize: 38 }}>
                ⛄
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
