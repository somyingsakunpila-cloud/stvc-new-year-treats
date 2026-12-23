
"use client";

import { useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [cakeQty, setCakeQty] = useState(1);
  const [cookieQty, setCookieQty] = useState(1);
  const [delivery, setDelivery] = useState("pickup");
  const [page, setPage] = useState("order");
  const [orderCode, setOrderCode] = useState("");

  // ราคาสินค้า
  const cakePrice = 250;
  const cookiePrice = 120;

  // คำนวณยอดรวม
  const total =
    cakeQty * cakePrice +
    cookieQty * cookiePrice;

  // เงื่อนไขส่วนลด 10%
  const discount = total >= 500 ? total * 0.10 : 0;

  // ยอดสุทธิ
  const netTotal = total - discount;

  // มัดจำ 50%
  const deposit = netTotal * 0.50;

  // ยอดคงเหลือ
  const remaining = netTotal - deposit;

  // ตรวจสอบจำนวนสินค้า
  const invalidQty = cakeQty < 1 || cookieQty < 1;

  const formatPrice = (price: number) =>
    price.toLocaleString("th-TH", {
      maximumFractionDigits: 2,
    });

  // ไปหน้าสรุป
  const goSummary = () => {
    if (invalidQty) {
      alert("กรุณากรอกจำนวนสินค้าอย่างน้อย 1 ชิ้น");
      return;
    }

    setPage("summary");
  };

  // ยืนยันคำสั่งซื้อ
  const confirmOrder = () => {
    setOrderCode(
      "NYT" + Date.now().toString().slice(-8)
    );
    setPage("confirmation");
  };

  return (
    <main className="app-container">

      {/* HEADER */}
      <header className="header">
        <div className="header-icon">🎂</div>
        <h1>STVC New Year Treats</h1>
        <p>Sweet New Year, Happy Together ❤️</p>
      </header>

      {/* หน้าเลือกสินค้า */}
      {page === "order" && (
        <section>
          <h2 className="section-title">
            🎁 เลือกสินค้าของเรา
          </h2>

          <ProductCard
            name="เค้กเนยสด"
            price={cakePrice}
            emoji="🎂"
            qty={cakeQty}
            setQty={setCakeQty}
          />

          <ProductCard
            name="คุกกี้เนย"
            price={cookiePrice}
            emoji="🍪"
            qty={cookieQty}
            setQty={setCookieQty}
          />

          {invalidQty && (
            <p className="error">
              ⚠️ จำนวนสินค้าต้องไม่น้อยกว่า 1
            </p>
          )}

          <h2 className="section-title">
            🚚 วิธีรับสินค้า
          </h2>

          <div className="delivery-box">
            <label>
              <input
                type="radio"
                name="delivery"
                checked={delivery === "pickup"}
                onChange={() => setDelivery("pickup")}
              />
              รับที่จุดจำหน่าย
            </label>

            <label>
              <input
                type="radio"
                name="delivery"
                checked={delivery === "shipping"}
                onChange={() => setDelivery("shipping")}
              />
              จัดส่ง
            </label>
          </div>

          <div className="total-box">
            <span>ยอดรวมสินค้า</span>
            <strong>{formatPrice(total)} บาท</strong>
          </div>

          <button
            className="primary-btn"
            onClick={goSummary}
          >
            ถัดไป →
          </button>
        </section>
      )}

      {/* หน้าสรุปยอด */}
      {page === "summary" && (
        <section>
          <h2 className="section-title">
            🧾 สรุปคำสั่งซื้อ
          </h2>

          <div className="summary-card">
            <p>🎂 เค้กเนยสด × {cakeQty}</p>
            <strong>
              {formatPrice(cakeQty * cakePrice)} บาท
            </strong>

            <hr />

            <p>🍪 คุกกี้เนย × {cookieQty}</p>
            <strong>
              {formatPrice(cookieQty * cookiePrice)} บาท
            </strong>

            <hr />

            <div className="price-row">
              <span>ยอดรวม</span>
              <strong>{formatPrice(total)} บาท</strong>
            </div>

            <div className="price-row discount">
              <span>ส่วนลด {total >= 500 ? "10%" : "0%"}</span>
              <strong>-{formatPrice(discount)} บาท</strong>
            </div>

            {total >= 500 ? (
              <p className="success-text">
                🎉 ยินดีด้วย! คุณได้รับส่วนลด 10%
              </p>
            ) : (
              <p className="hint-text">
                ซื้อครบ 500 บาท รับส่วนลด 10%
              </p>
            )}

            <hr />

            <div className="net-total">
              <span>ยอดสุทธิ</span>
              <strong>{formatPrice(netTotal)} บาท</strong>
            </div>

            <div className="price-row">
              <span>มัดจำ 50%</span>
              <strong>{formatPrice(deposit)} บาท</strong>
            </div>

            <div className="price-row">
              <span>ยอดคงเหลือ</span>
              <strong>{formatPrice(remaining)} บาท</strong>
            </div>

            <hr />

            <p>
              วิธีรับสินค้า:{" "}
              {delivery === "pickup"
                ? "รับที่จุดจำหน่าย"
                : "จัดส่ง"}
            </p>
          </div>

          <button
            className="primary-btn"
            onClick={confirmOrder}
          >
            ✓ ยืนยันคำสั่งซื้อ
          </button>

          <button
            className="secondary-btn"
            onClick={() => setPage("order")}
          >
            ← กลับไปเลือกสินค้า
          </button>
        </section>
      )}

      {/* หน้ายืนยันคำสั่งซื้อ */}
      {page === "confirmation" && (
        <section className="confirmation">

          <div className="success-icon">✓</div>

          <h2>สั่งซื้อสำเร็จ!</h2>

          <p>ขอบคุณที่ใช้บริการ STVC New Year Treats</p>

          <div className="order-code">
            <span>รหัสคำสั่งซื้อ</span>
            <h3>{orderCode}</h3>
            <span className="status">
              สถานะ: รอการยืนยัน
            </span>
          </div>

          <div className="summary-card">
            <h3>รายละเอียดสินค้า</h3>
            <p>🎂 เค้กเนยสด × {cakeQty}</p>
            <p>🍪 คุกกี้เนย × {cookieQty}</p>

            <hr />

            <div className="net-total">
              <span>ยอดชำระทั้งหมด</span>
              <strong>{formatPrice(netTotal)} บาท</strong>
            </div>

            <p>ยอดมัดจำ: {formatPrice(deposit)} บาท</p>
            <p>ยอดคงเหลือ: {formatPrice(remaining)} บาท</p>
          </div>

          <button
            className="primary-btn"
            onClick={() => {
              setCakeQty(1);
              setCookieQty(1);
              setDelivery("pickup");
              setPage("order");
            }}
          >
            🏠 กลับหน้าหลัก
          </button>
        </section>
      )}

      <footer>
        <p>🎄 STVC New Year Treats © 2026</p>
        <small>Made with ❤️ for New Year</small>
      </footer>

    </main>
  );
}
