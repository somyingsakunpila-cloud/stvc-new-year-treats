
type OrderSummaryProps = {
  total: number;
  discount: number;
  netTotal: number;
  deposit: number;
  remaining: number;
};

export default function OrderSummary({
  total,
  discount,
  netTotal,
  deposit,
  remaining,
}: OrderSummaryProps) {

  const money = (value: number) =>
    value.toLocaleString("th-TH", {
      maximumFractionDigits: 2,
    });

  return (
    <div className="summary-card">

      <h3>🧾 สรุปยอดคำสั่งซื้อ</h3>

      <div className="price-row">
        <span>ยอดรวมสินค้า</span>
        <strong>{money(total)} บาท</strong>
      </div>

      <div className="price-row discount">
        <span>ส่วนลด 10%</span>
        <strong>-{money(discount)} บาท</strong>
      </div>

      {discount > 0 ? (
        <p className="success-text">
          🎉 คุณได้รับส่วนลด 10% แล้ว
        </p>
      ) : (
        <p className="hint-text">
          ซื้อครบ 500 บาท รับส่วนลด 10%
        </p>
      )}

      <hr />

      <div className="net-total">
        <span>ยอดสุทธิ</span>
        <strong>{money(netTotal)} บาท</strong>
      </div>

      <div className="price-row">
        <span>ยอดมัดจำ 50%</span>
        <strong>{money(deposit)} บาท</strong>
      </div>

      <div className="price-row">
        <span>ยอดคงเหลือ</span>
        <strong>{money(remaining)} บาท</strong>
      </div>

      <hr />

      <p className="summary-note">
        ❤️ ขอบคุณที่เลือกใช้บริการ STVC New Year Treats
      </p>

    </div>
  );
}
