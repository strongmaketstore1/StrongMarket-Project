import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { createOrderItems } from "../types/order";
import { startPaystackPayment } from "../paystackService";
import {
  createFirestoreOrder,
  getMerchantIds,
} from "../firestoreOrders";
import type { Order } from "../types/order";
import { auth, db } from "../firebase";
import { addDoc, collection, doc, updateDoc } from "firebase/firestore";

export default function Checkout() {
  const { items, itemCount, subtotal } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [error, setError] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const currencySymbol = "$";
  const displayLocale = "en-US";

  // Paystack expects payment amounts in the smallest
  // currency unit: cents for USD.
  const paymentAmount = Math.round(subtotal * 100);

  // --- DARK MODE ---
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
  const inputBg = isDark ? "#0f172a" : "#ffffff";
  const inputBorder = isDark ? "#334155" : "#dddddd";
  const divider = isDark ? "#334155" : "#eeeeee";

  useEffect(() => {
    const user = auth.currentUser;

    if (!user) {
      return;
    }

    setCustomerName(user.displayName || "");
    setCustomerEmail(user.email || "");
  }, []);

  if (items.length === 0) {
    return (
      <main className="checkout-page" style={{ padding: "16px", maxWidth: "800px", margin: "0 auto", width: "100%", boxSizing: "border-box", background: pageBg, color: text, minHeight: "60vh" }}>
        <div className="empty-cart" style={{ textAlign: "center", padding: "40px 0" }}>
          <p className="eyebrow" style={{ color: subText }}>CHECKOUT</p>

          <h1 style={{ color: text }}>Your cart is empty.</h1>

          <p style={{ color: subText }}>
            Add a digital product before continuing to
            checkout.
          </p>

          <Link className="primary-btn" to="/shop">
            Browse Products
          </Link>
        </div>
      </main>
    );
  }

  async function handleContinue() {
    setError("");

    if (!customerName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!customerEmail.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!Number.isFinite(subtotal) || subtotal <= 0) {
      setError("Your order total is invalid. Please review your cart.");
      return;
    }

    setIsPaying(true);

    try {
      const orderId = `CHILVO-${Date.now()}`;
      const paymentReference = orderId;

      const orderItems = createOrderItems(items);
      const merchantIds = getMerchantIds(orderItems);

      const order: Order = {
        id: orderId,
        customerId: auth.currentUser?.uid || "guest",
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        items: orderItems,
        merchantIds,
        subtotal,
        currency: "USD",
        status: "pending",
        paymentReference,
        createdAt: new Date().toISOString(),
      };

      await createFirestoreOrder(order);

      startPaystackPayment(
        {
          email: customerEmail.trim(),
          amount: paymentAmount,
          currency: "USD",
          reference: paymentReference,
          callback_url: `${window.location.origin}/order-success`,
          metadata: {
            customerName: customerName.trim(),
            orderId,
            itemCount,
            subtotal,
            currency: "USD",
            merchantIds,
            items: orderItems,
          },
        },
        import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
        // onSuccess - only now we mark as paid + create earnings
        async (response: any) => {
          try {
            await updateDoc(doc(db, "orders", orderId), {
              status: "paid",
              paidAt: new Date().toISOString(),
              paystackReference: response?.reference || paymentReference,
            });

            // Create earnings ONLY after successful payment
            const byMerchant: Record<string, number> = {};
            for (const item of orderItems) {
              const merchantId = item.merchantId || "unknown";
              const totalForItem = item.price * item.quantity;
              byMerchant[merchantId] = (byMerchant[merchantId] || 0) + totalForItem;
            }

            for (const merchantId in byMerchant) {
              const gross = byMerchant[merchantId];
              const commission = gross * 0.10;
              const net = gross - commission;

              await addDoc(collection(db, "merchantEarnings"), {
                orderId: orderId,
                merchantId: merchantId,
                currency: "USD",
                grossSales: gross,
                commissionRate: 0.10,
                commissionAmount: commission,
                netEarnings: net,
                status: "pending",
                createdAt: new Date().toISOString(),
              });
            }

            window.location.href = `/order-success?reference=${response?.reference || paymentReference}`;
          } catch (e) {
            console.error("ORDER UPDATE ERROR:", e);
            setError("Payment succeeded but order update failed. Contact support with reference: " + paymentReference);
          }
          setIsPaying(false);
        },
        // onClose / cancelled
        () => {
          setIsPaying(false);
          setError("Payment was cancelled.");
        },
        // onError
        (paymentError: any) => {
          setIsPaying(false);
          setError(paymentError?.message || "Payment failed. Please try again.");
        },
      );
    } catch (error) {
      console.error("PAYMENT START ERROR:", error);

      setIsPaying(false);

      setError(
        error instanceof Error
          ? error.message
          : "Unable to start payment. Please try again.",
      );
    }
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px",
    fontSize: "15px",
    border: `1px solid ${inputBorder}`,
    borderRadius: "8px",
    boxSizing: "border-box",
    marginTop: "6px",
    display: "block",
    background: inputBg,
    color: text,
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "14px",
    fontWeight: "600",
    marginBottom: "16px",
    color: text,
  };

  return (
    <main className="checkout-page" style={{ padding: "16px", maxWidth: "900px", margin: "0 auto", width: "100%", boxSizing: "border-box", background: pageBg, color: text, minHeight: "60vh" }}>
      <div className="checkout-header" style={{ marginBottom: "20px" }}>
        <p className="eyebrow" style={{ color: subText }}>SECURE CHECKOUT</p>

        <h1 style={{ fontSize: "24px", margin: "4px 0 6px", lineHeight: "1.2", color: text }}>Complete your purchase.</h1>

        <p style={{ margin: 0, color: subText, fontSize: "14px", lineHeight: "1.5" }}>
          Review your order and enter your details to
          continue.
        </p>
      </div>

      <div className="checkout-layout" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <section className="checkout-form" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div className="checkout-section" style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: "12px", padding: "20px 16px" }}>
            <h2 style={{ fontSize: "18px", margin: "0 0 16px", color: text }}>Customer information</h2>

            <label style={labelStyle}>
              Full name

              <input
                type="text"
                value={customerName}
                onChange={(event) =>
                  setCustomerName(event.target.value)
                }
                placeholder="Your full name"
                style={inputStyle}
              />
            </label>

            <label style={{ ...labelStyle, marginBottom: 0 }}>
              Email address

              <input
                type="email"
                value={customerEmail}
                onChange={(event) =>
                  setCustomerEmail(event.target.value)
                }
                placeholder="you@example.com"
                style={inputStyle}
              />
            </label>

            {error && (
              <p className="form-error" style={{ color: "#d00", background: isDark ? "#450a0a" : "#fff0f0", padding: "10px 12px", borderRadius: "8px", fontSize: "13px", margin: "16px 0 0" }}>
                {error}
              </p>
            )}
          </div>

          <button
            className="primary-btn checkout-submit"
            type="button"
            onClick={handleContinue}
            disabled={isPaying}
            style={{ width: "100%", padding: "14px", fontSize: "16px", borderRadius: "10px", border: "none", cursor: "pointer", opacity: isPaying ? 0.6 : 1 }}
          >
            {isPaying ? "Opening Paystack..." : "Pay now"}
          </button>
        </section>

        <aside className="checkout-summary" style={{ background: summaryBg, padding: "20px 16px", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "12px", color: text, border: `1px solid ${summaryBorder}` }}>
          <p className="eyebrow" style={{ margin: 0, color: subText }}>YOUR ORDER</p>

          <h2 style={{ margin: "0 0 4px", fontSize: "20px", color: text }}>Order summary</h2>

          {items.map((item) => (
            <div
              className="checkout-item"
              key={item.product.id}
              style={{ display: "flex", justifyContent: "space-between", gap: "12px", paddingBottom: "12px", borderBottom: `1px solid ${divider}`, alignItems: "flex-start" }}
            >
              <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "2px" }}>
                <strong style={{ fontSize: "14px", lineHeight: "1.3", display: "block", color: text }}>
                  {item.product.name}
                </strong>

                <span style={{ fontSize: "12px", color: subText }}>
                  Quantity: {item.quantity}
                </span>
              </div>

              <strong style={{ fontSize: "14px", whiteSpace: "nowrap", color: text }}>
                {currencySymbol}
                {(
                  item.product.price * item.quantity
                ).toLocaleString(displayLocale, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </strong>
            </div>
          ))}

          <div className="summary-row" style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: text }}>
            <span>Items</span>

            <span>{itemCount}</span>
          </div>

          <div className="summary-total" style={{ display: "flex", justifyContent: "space-between", fontSize: "16px", fontWeight: "700", borderTop: `1px solid ${summaryBorder}`, paddingTop: "12px", color: text }}>
            <span>Total</span>

            <strong>
              {currencySymbol}
              {subtotal.toLocaleString(displayLocale, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </strong>
          </div>

          <p className="checkout-note" style={{ fontSize: "12px", color: subText, lineHeight: "1.5", margin: 0 }}>
            Digital products are delivered electronically
            after successful payment.
          </p>
        </aside>
      </div>
    </main>
  );
}
