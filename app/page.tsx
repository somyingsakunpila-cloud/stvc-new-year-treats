'use client';

import React, { useState } from 'react';
import ProductCard, { Product, ProductIllustration } from '../components/ProductCard';
import OrderSummary from '../components/OrderSummary';

const INITIAL_PRODUCTS: Product[] = [
  { id: 'cake', name: 'เค้กเนยสด', price: 250, unit: 'ชิ้น', qty: 2 },
  { id: 'cookie', name: 'คุกกี้เนย', price: 120, unit: 'กล่อง', qty: 1 },
];

export default function HomePage() {
  const [screen, setScreen] = useState<1 | 2 | 3>(1);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>('pickup');
  const [validationMsg, setValidationMsg] = useState<string>('');
  const [orderNumber, setOrderNumber] = useState<number>(1);
  const [finalTotal, setFinalTotal] = useState<number>(0);

  // คำนวณยอดรวมแบบเรียลไทม์
  const realtimeSubtotal = products.reduce(
    (sum, item) => sum + item.price * Math.max(0, item.qty),
    0
  );
  const totalItemsCount = products.reduce(
    (sum, item) => sum + Math.max(0, item.qty),
    0
  );

  // ตรวจสอบ Validation เมื่อกรอกจำนวนติดลบหรือเป็น 0
  const handleUpdateQty = (id: 'cake' | 'cookie', rawValue: number) => {
    if (rawValue < 0) {
      setValidationMsg('⚠️ จำนวนสินค้าไม่สามารถติดลบได้ ระบบปรับค่าเป็น 0');
      setProducts((prev) =>
        prev.map((item) => (item.id === id ? { ...item, qty: 0 } : item))
      );
      return;
    }

    const updatedProducts = products.map((item) =>
      item.id === id ? { ...item, qty: rawValue } : item
    );
    setProducts(updatedProducts);

    const newTotalCount = updatedProducts.reduce((sum, item) => sum + item.qty, 0);
    if (newTotalCount === 0) {
      setValidationMsg('⚠️ กรุณาระบุจำนวนสินค้าอย่างน้อย 1 รายการ (ต้องมากกว่า 0)');
    } else {
      setValidationMsg('');
    }
  };

  const handleNextToSummary = () => {
    if (totalItemsCount <= 0) {
      setValidationMsg('⚠️ กรุณาระบุจำนวนสินค้าอย่างน้อย 1 รายการก่อนดำเนินการต่อ');
      return;
    }
    setValidationMsg('');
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
    setValidationMsg('⚠️ กรุณาระบุจำนวนสินค้าอย่างน้อย 1 รายการ');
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
            <span style={{ position: 'absolute', left: 16, top: 10, fontSize: 24 }}>🎄</span>
            <span style={{ position: 'absolute', right: 16, top: 14, fontSize: 28 }}>🎄</span>
            <div style={{ fontSize: 20, marginBottom: 2 }}>🎅</div>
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

          {/* แสดงยอดรวมเรียลไทม์ */}
          <div className="realtime-bar">
            <span>ยอดรวมเบื้องต้น ({totalItemsCount} รายการ)</span>
            <span>{realtimeSubtotal.toLocaleString()} บาท</span>
          </div>

          {/* วิธีรับสินค้า */}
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
                จัดส่ง (+50 บ.) 🚚
              </label>
            </div>
          </div>

          <div className="bottom-bar">
            {validationMsg && <div className="error-banner">{validationMsg}</div>}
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
                fontSize: 38,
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
            <span style={{ position: 'absolute', left: 16, top: 8, fontSize: 28 }}>🎈</span>
            <span style={{ position: 'absolute', right: 16, top: 8, fontSize: 28 }}>🎈</span>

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
              <div className="confirm-cake-box">
                <ProductIllustration id="cake" />
              </div>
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
              <span style={{ position: 'absolute', left: 0, bottom: 0, fontSize: 30 }}>
                🎄
              </span>
              <button
                className="btn-red"
                style={{ width: '74%' }}
                onClick={handleResetHome}
              >
                🏠 กลับหน้าหลัก
              </button>
              <span style={{ position: 'absolute', right: 0, bottom: 0, fontSize: 36 }}>
                ⛄
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
