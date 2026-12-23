
type ProductCardProps = {
  name: string;
  price: number;
  emoji: string;
  qty: number;
  setQty: (value: number) => void;
};

export default function ProductCard({
  name,
  price,
  emoji,
  qty,
  setQty,
}: ProductCardProps) {

  return (
    <div className="product-card">

      <div className="product-image">
        {emoji}
      </div>

      <div className="product-info">

        <h3>{name}</h3>

        <p className="product-price">
          {price.toLocaleString("th-TH")} บาท
        </p>

        <div className="quantity-control">

          <button
            type="button"
            onClick={() =>
              setQty(Math.max(0, qty - 1))
            }
          >
            −
          </button>

          <input
            type="number"
            min="0"
            value={qty}
            onChange={(e) => {
              const value = e.target.value;
              setQty(
                value === ""
                  ? 0
                  : Math.max(0, Number(value))
              );
            }}
          />

          <button
            type="button"
            onClick={() => setQty(qty + 1)}
          >
            +
          </button>

        </div>

        <p className="subtotal">
          รวม { (price * qty).toLocaleString("th-TH") } บาท
        </p>

      </div>
    </div>
  );
}
