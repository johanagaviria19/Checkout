import { useState } from "react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";

const initialItems = [
  {
    id: 1,
    name: "Denim T-Shirt",
    ref: "Ref. 007197456",
    color: "Blue",
    qty: 2,
    price: 7500,
    img: "https://images.unsplash.com/photo-1761426857312-7931f596e6f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
  },
  {
    id: 2,
    name: "Denim Pants",
    ref: "Ref. 011015233",
    color: "Blue",
    qty: 3,
    price: 9000,
    img: "https://images.unsplash.com/photo-1588544622467-6df9eef29c7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
  },
  {
    id: 3,
    name: "Sony Smartwat...",
    ref: "Ref. 004822981",
    color: "Black",
    qty: 1,
    price: 24500,
    img: "https://images.unsplash.com/photo-1517907264075-2eac7e8d9765?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
  },
  {
    id: 4,
    name: "Cognac Oxford",
    ref: "Ref. 035772962",
    color: "Brown",
    qty: 1,
    price: 4500,
    img: "https://images.unsplash.com/photo-1653868250450-b83e6263d427?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
  },
];

export default function App() {
  const [items, setItems] = useState(initialItems);
  const [cardType, setCardType] = useState<"mastercard" | "visa" | "verve" | null>("mastercard");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState({ d: "", m: "", y: "" });
  const [cvv, setCvv] = useState("");
  const [detailsOpen, setDetailsOpen] = useState(true);

  const updateQty = (id: number, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item)
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="flex h-screen w-full overflow-hidden" style={{ background: "#EAECEC" }}>
      {/* Left Panel */}
      <div className="flex flex-col flex-1 px-16 py-10" style={{ background: "#eaeaea" }}>
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <div style={{ width: "48px", height: "48px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src="/brand-mark.svg" alt="Brand mark" width={48} height={48} />
          </div>
          <div style={{ width: "1px", height: "40px", background: "#bbb" }} />
          <span style={{ fontSize: "22px", color: "#444", fontWeight: 300, letterSpacing: "0.02em" }}>Your Shopping Cart</span>
        </div>

        {/* Cart Items */}
        <div className="flex flex-col gap-3 flex-1">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center"
              style={{
                background: "#DCDCDC",
                borderRadius: "8px",
                padding: "12px 20px 12px 16px",
                minHeight: "clamp(90px, 12vw, 120px)",
                position: "relative",
              }}
            >
              {/* Product Image */}
              <div
                className="flex items-center justify-center mr-6"
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  background: "#fff",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <ImageWithFallback
                  src={item.img}
                  alt={item.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              {/* Name & Ref */}
              <div style={{ minWidth: "160px", flex: "0 0 160px" }}>
                <div style={{ fontSize: "15px", color: "#333", fontWeight: 400 }}>{item.name}</div>
                <div style={{ fontSize: "11px", color: "#999", marginTop: "2px" }}>{item.ref}</div>
              </div>

              {/* Color */}
              <div style={{ minWidth: "70px", flex: "0 0 70px", fontSize: "14px", color: "#555" }}>
                {item.color}
              </div>

              <div className="flex items-center gap-3 mr-8" style={{ minWidth: "64px", flex: "0 0 64px" }}>
                <div style={{ fontSize: "14px", color: "#555", minWidth: "24px", textAlign: "center" }}>{item.qty}</div>
                <div className="flex flex-col items-center" style={{ gap: "clamp(4px, 1.2vh, 12px)" }}>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    style={{
                      width: "clamp(22px, 2.8vh, 28px)",
                      height: "clamp(22px, 2.8vh, 28px)",
                      borderRadius: "50%",
                      background: "#b0b0b0",
                      border: "none",
                      color: "#fff",
                      fontSize: "clamp(14px, 2vh, 18px)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      lineHeight: 1,
                    }}
                  >+</button>
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    style={{
                      width: "clamp(22px, 2.8vh, 28px)",
                      height: "clamp(22px, 2.8vh, 28px)",
                      borderRadius: "50%",
                      background: "#b0b0b0",
                      border: "none",
                      color: "#fff",
                      fontSize: "clamp(16px, 2.1vh, 20px)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      lineHeight: 1,
                    }}
                  >−</button>
                </div>
              </div>

              {/* Price */}
              <div style={{ flex: 1, fontSize: "15px", color: "#444", fontWeight: 400 }}>
                {(item.price * item.qty).toLocaleString("en-NG", { minimumFractionDigits: 2 })} NGN
              </div>

              {/* Remove */}
              <button
                onClick={() => removeItem(item.id)}
                aria-label="Remove item"
                style={{
                  position: "absolute",
                  right: "-20px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  color: "#777",
                  fontSize: "18px",
                  lineHeight: 1,
                  cursor: "pointer",
                  padding: "0 2px",
                }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-8">
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#555",
              fontSize: "14px",
            }}
          >
            <span style={{ fontSize: "20px" }}>←</span>
            Back to Shop
          </button>
          <div style={{ fontSize: "15px", color: "#444" }}>
            <span style={{ marginRight: "16px", color: "#777" }}>Subtotal:</span>
            <span style={{ fontWeight: 500, color: "#333" }}>
              {subtotal.toLocaleString("en-NG", { minimumFractionDigits: 2 })} NGN
            </span>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div
        className="flex flex-col relative"
        style={{
          width: detailsOpen ? "380px" : "46px",
          background: "#2e2a22",
          flexShrink: 0,
          transition: "width 220ms ease",
        }}
      >
        <button
          onClick={() => setDetailsOpen((v) => !v)}
          style={{
            position: "absolute",
            left: "-18px",
            top: "100px",
            background: "#2e2a22",
            borderRadius: "6px 0 0 6px",
            padding: "14px 8px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            alignItems: "center",
            cursor: "pointer",
          }}
        >
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#6b6450" }} />
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#d4a000" }} />
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#6b6450" }} />
        </button>

        {detailsOpen && (
        <div className="flex flex-col flex-1 px-10 pt-14 pb-6 items-center">
          <div style={{ width: "100%", maxWidth: "360px", margin: "0 auto", textAlign: "left" }}>
          <h2 style={{ fontSize: "26px", color: "#d4a000", fontWeight: 400, marginBottom: "28px" }}>
            Card Details
          </h2>

          <div style={{ marginBottom: "24px" }}>
            <div style={{ fontSize: "13px", color: "#bbb", marginBottom: "16px" }}>Select Card Type</div>
            <div className="flex items-center gap-8">
              <button
                onClick={() => setCardType("mastercard")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  opacity: cardType === "mastercard" ? 1 : 0.4,
                  padding: 0,
                }}
              >
                <div className="flex items-center">
                  <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#e8e8e8", marginRight: "-10px", zIndex: 2 }} />
                  <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#aaaaaa", zIndex: 1 }} />
                </div>
              </button>
              <button
                onClick={() => setCardType("visa")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  opacity: cardType === "visa" ? 1 : 0.4,
                  padding: 0,
                }}
              >
                <span style={{ fontSize: "20px", fontStyle: "italic", fontWeight: 700, color: "#bbb", letterSpacing: "1px" }}>VISA</span>
              </button>
              <button
                onClick={() => setCardType("verve")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  opacity: cardType === "verve" ? 1 : 0.4,
                  padding: 0,
                }}
              >
                <span style={{ fontSize: "18px", fontWeight: 600, color: "#bbb" }}>
                  <span style={{ fontStyle: "italic" }}>V</span>erve
                </span>
              </button>
            </div>
          </div>

          <div style={{ marginBottom: "28px" }}>
            <div style={{ fontSize: "13px", color: "#bbb", marginBottom: "10px" }}>Card Number</div>
            <input
              type="text"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              maxLength={19}
              placeholder=""
              style={{
                background: "none",
                border: "none",
                borderBottom: "1px solid #6b6450",
                width: "100%",
                color: "#eee",
                fontSize: "15px",
                padding: "4px 0",
                outline: "none",
              }}
            />
          </div>

          <div className="flex items-start justify-center gap-10" style={{ marginBottom: "8px" }}>
            <div>
              <div style={{ fontSize: "13px", color: "#bbb", marginBottom: "10px" }}>Expiry Date</div>
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={expiry.d}
                  onChange={(e) => setExpiry({ ...expiry, d: e.target.value })}
                  maxLength={2}
                  placeholder="__"
                  style={{
                    background: "none",
                    border: "none",
                    borderBottom: "1px solid #6b6450",
                    width: "32px",
                    color: "#eee",
                    fontSize: "14px",
                    padding: "4px 0",
                    outline: "none",
                    textAlign: "center",
                  }}
                />
                <span style={{ color: "#6b6450", fontSize: "16px" }}>/</span>
                <input
                  type="text"
                  value={expiry.m}
                  onChange={(e) => setExpiry({ ...expiry, m: e.target.value })}
                  maxLength={2}
                  placeholder="__"
                  style={{
                    background: "none",
                    border: "none",
                    borderBottom: "1px solid #6b6450",
                    width: "32px",
                    color: "#eee",
                    fontSize: "14px",
                    padding: "4px 0",
                    outline: "none",
                    textAlign: "center",
                  }}
                />
                <span style={{ color: "#6b6450", fontSize: "16px" }}>/</span>
                <input
                  type="text"
                  value={expiry.y}
                  onChange={(e) => setExpiry({ ...expiry, y: e.target.value })}
                  maxLength={4}
                  placeholder="__"
                  style={{
                    background: "none",
                    border: "none",
                    borderBottom: "1px solid #6b6450",
                    width: "40px",
                    color: "#eee",
                    fontSize: "14px",
                    padding: "4px 0",
                    outline: "none",
                    textAlign: "center",
                  }}
                />
              </div>
            </div>
            <div style={{ minWidth: "80px" }}>
              <div style={{ fontSize: "13px", color: "#bbb", marginBottom: "10px" }}>CVV</div>
              <input
                type="text"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                maxLength={4}
                placeholder="____"
                style={{
                  background: "none",
                  border: "none",
                  borderBottom: "1px solid #6b6450",
                  width: "60px",
                  color: "#eee",
                  fontSize: "14px",
                  padding: "4px 0",
                  outline: "none",
                  textAlign: "center",
                }}
              />
            </div>
          </div>
          </div>
        </div>
        )}

        {detailsOpen && (
        <button
          style={{
            background: "#d4a000",
            border: "none",
            color: "#222",
            fontSize: "17px",
            fontWeight: 600,
            padding: "24px",
            cursor: "pointer",
            letterSpacing: "0.05em",
            textAlign: "center",
            width: "100%",
            maxWidth: "360px",
            alignSelf: "center",
          }}
        >
          Checkout
        </button>
        )}
      </div>
    </div>
  );
}
