import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, itemCount, subtotal, removeFromCart, updateQuantity, clearCart } = useCart();

  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const update = () => {
      try {
        setIsDark(
          document.body.classList.contains("dark-mode") ||
          document.documentElement.classList.contains("dark") ||
          localStorage.getItem("chilvo-theme") === "dark"
        );
      } catch {}
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("storage", update);
    window.addEventListener("chilvo-theme-changed", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("storage", update);
      window.removeEventListener("chilvo-theme-changed", update);
    };
  }, []);

  const pageBg = isDark ? "#0f172a" : "#ffffff";
  const text = isDark ? "#ffffff" : "#111111";
  const subText = isDark ? "#cbd5e1" : "#666666";
  const cardBg = isDark ? "#1e293b" : "#ffffff";
  const cardBorder = isDark ? "#334155" : "#eeeeee";
  const summaryBg = isDark ? "#1e293b" : "#f8f9fa";
  const summaryBorder = isDark ? "#334155" : "#dddddd";
  const qtyBg = isDark ? "#0f172a" : "#f8f8f8";
  const qtyBorder = isDark ? "#334155" : "#dddddd";
  const clearBorder = isDark ? "#475569" : "#dddddd";

  const formatCurrency = (amount: number) =>
    (Number(amount) || 0).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  if (items.length === 0) {
    return (
      <main className="cart-page" style={{ padding: "16px", maxWidth: "800px", margin: "0 auto", width: "100%", boxSizing: "border-box", background: pageBg, color: text, minHeight: "60vh" }}>
        <div style={{ textAlign: "center", padding: "40px 0" }}>
          <p className="eyebrow" style={{ color: subText }}>YOUR CART</p>
          <h1 style={{ color: text }}>Your cart is empty.</h1>
          <p style={{ color: subText }}>Discover something useful from the CHILVO marketplace.</p>
          <Link className="primary-btn" to="/shop">Browse Products</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page" style={{ padding: "16px", maxWidth: "900px", margin: "0 auto", width: "100%", boxSizing: "border-box", background: pageBg, color: text }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "20px" }}>
        <div>
          <p className="eyebrow" style={{ color: subText }}>YOUR CART</p>
          <h1 style={{ fontSize: "24px", margin: "4px 0 6px", lineHeight: "1.2", color: text }}>Your digital products</h1>
          <p style={{ margin: 0, color: subText, fontSize: "14px" }}>{itemCount} {itemCount === 1 ? "item" : "items"} in your cart.</p>
        </div>
        <button type="button" onClick={clearCart} style={{ background: isDark ? "#1e293b" : "transparent", border: `1px solid ${clearBorder}`, color: text, padding: "6px 10px", borderRadius: "6px", fontSize: "12px", cursor: "pointer", whiteSpace: "nowrap" }}>Clear Cart</button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {items.map((item) => {
            const product = item.product;
            if (!product) return null;
            return (
              <article key={product.id} style={{ display: "flex", gap: "12px", padding: "12px", background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: "12px", alignItems: "flex-start" }}>
                <div style={{ width: "80px", height: "80px", minWidth: "80px", background: "#ffffff", borderRadius: "8px", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${cardBorder}` }}>
                  {product.image ? (
                    <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
                  ) : (
                    <span style={{ fontSize: "10px", textAlign: "center", padding: "4px", color: "#111111" }}>{(product.category || "").replace("-", " ").toUpperCase()}</span>
                  )}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p className="eyebrow" style={{ fontSize: "10px", margin: "0 0 4px", color: subText }}>{(product.category || "").replace("-", " ").toUpperCase()}</p>
                  <h2 style={{ fontSize: "16px", margin: "0 0 4px", lineHeight: "1.3", color: text }}>{product.name}</h2>
                  <p style={{ fontSize: "13px", color: subText, margin: "0 0 8px", lineHeight: "1.4" }}>{product.shortDescription}</p>
                  <strong style={{ fontSize: "15px", display: "block", marginBottom: "10px", color: text }}>{formatCurrency(product.price)}</strong>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <div style={{ display: "flex", alignItems: "center", border: `1px solid ${qtyBorder}`, borderRadius: "8px", overflow: "hidden" }}>
                      <button type="button" onClick={() => updateQuantity(product.id, item.quantity - 1)} style={{ width: "32px", height: "32px", border: "none", background: qtyBg, color: text, fontSize: "16px", cursor: "pointer" }}>−</button>
                      <span style={{ width: "32px", textAlign: "center", fontSize: "14px", fontWeight: "600", color: text }}>{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(product.id, item.quantity + 1)} style={{ width: "32px", height: "32px", border: "none", background: qtyBg, color: text, fontSize: "16px", cursor: "pointer" }}>+</button>
                    </div>
                    <button type="button" onClick={() => removeFromCart(product.id)} style={{ background: "none", border: "none", color: "#f87171", fontSize: "13px", cursor: "pointer", padding: 0 }}>Remove</button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <aside style={{ background: summaryBg, padding: "20px 16px", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "12px", color: text, border: `1px solid ${summaryBorder}` }}>
          <p className="eyebrow" style={{ margin: 0, color: subText }}>ORDER SUMMARY</p>
          <h2 style={{ margin: "0 0 4px", fontSize: "20px", color: text }}>Summary</h2>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: text }}><span>Items</span><span>{itemCount}</span></div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: text }}><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: text }}><span>Delivery</span><span>Instant</span></div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "16px", fontWeight: "700", borderTop: `1px solid ${summaryBorder}`, paddingTop: "12px", marginTop: "4px", color: text }}><span>Total</span><strong>{formatCurrency(subtotal)}</strong></div>
          <Link className="primary-btn" to="/checkout" style={{ textAlign: "center", display: "block", marginTop: "8px" }}>Proceed to Checkout</Link>
          <Link to="/shop" style={{ textAlign: "center", fontSize: "14px", color: isDark ? "#93c5fd" : undefined }}>Continue Shopping</Link>
        </aside>
      </div>
    </main>
  );
}
