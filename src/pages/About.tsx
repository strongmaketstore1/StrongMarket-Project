import { Link } from "react-router-dom";
import { useState } from "react";

const WHAT_WE_DO = [
  { icon: "▦", title: "Templates", desc: "Ready-to-use templates for work, content, and projects.", bg: "linear-gradient(135deg,#0066FF,#0047B3)" },
  { icon: "✧", title: "AI Prompt Packs", desc: "Ready-to-use prompts for smarter, faster workflows.", bg: "linear-gradient(135deg,#f97316,#ea580c)" },
  { icon: "◩", title: "Ebooks", desc: "Guides, ebooks and practical knowledge for growth.", bg: "linear-gradient(135deg,#059669,#065f46)" },
  { icon: "⬢", title: "Design", desc: "Logo packs, flyers, UI kits and design assets.", bg: "linear-gradient(135deg,#0066FF,#00A3FF)" },
  { icon: "♫", title: "Music", desc: "Beats, songs and sound packs.", bg: "linear-gradient(135deg,#0ea5e9,#0369a1)" },
  { icon: "📚", title: "Guides", desc: "Step-by-step guides to learn and grow faster.", bg: "linear-gradient(135deg,#111111,#434343)" },
];

const FAQS = [
  {
    q: "How do I receive my product?",
    a: "Instantly. After payment, you get instant access to download your product from your Account page. No waiting, no shipping.",
  },
  {
    q: "Do I need an account to buy?",
    a: "Yes, a free CHILVO account lets you access your downloads anytime, even if you change your phone or lose the file.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept secure card payments at checkout. Your payment is processed securely and we never see your card details.",
  },
  {
    q: "Can I use the product for commercial work?",
    a: "Yes, in most cases you can use it for your own business and client work. Check the product description for any limits.",
  },
  {
    q: "Do I get lifetime access?",
    a: "Yes. Buy once and you keep access to your download forever from your Account page.",
  },
  {
    q: "What if my download doesn't work?",
    a: "Go to My Account > My Orders and try downloading again. If it still doesn't work, contact us from the About page and we will help.",
  },
  {
    q: "Can I get a refund?",
    a: "Because digital products are delivered instantly, refunds are reviewed case-by-case. If the file is broken or not as described, tell us and we will fix it.",
  },
  {
    q: "How do I become a merchant?",
    a: "Tap Become a Merchant in the menu, fill the application, and wait for approval. Once approved, you can add products and earn from sales.",
  },
];

export default function About() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main style={{ width: "100%", boxSizing: "border-box", overflowX: "hidden", background: "#ffffff", color: "#111111", padding: "0 16px 32px" }}>
      <section style={{ padding: "24px 0 8px" }}>
        <h1 style={{ fontSize: "28px", lineHeight: "1.2", margin: "0 0 8px", fontWeight: 900 }}>About CHILVO</h1>
        <p style={{ fontSize: "14px", lineHeight: "1.6", color: "#555555", margin: 0 }}>
          Premium digital products. Simple. Accessible. Instant.
        </p>
        <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
          <Link to="/shop" style={{ flex: 1, textAlign: "center", background: "#111111", color: "#fff", padding: "14px 12px", borderRadius: "12px", fontWeight: 800, fontSize: "14px", textDecoration: "none" }}>
            Explore Products →
          </Link>
          <Link to="/merchant/apply" style={{ flex: 1, textAlign: "center", background: "#fff", color: "#111", border: "1px solid #e5e5e5", padding: "14px 12px", borderRadius: "12px", fontWeight: 700, fontSize: "14px", textDecoration: "none" }}>
            Become a Merchant
          </Link>
        </div>
      </section>

      <section style={{ marginTop: "24px" }}>
        <h2 style={{ fontSize: "22px", margin: "0 0 6px", fontWeight: 900 }}>What we do</h2>
        <p style={{ fontSize: "13px", color: "#555555", margin: "0 0 14px", lineHeight: "1.5" }}>
          We help creators sell and buyers find premium digital products in one place.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          {WHAT_WE_DO.map((item) => (
            <div key={item.title} style={{ padding: "16px 14px", borderRadius: "18px", background: item.bg, color: "#fff", boxSizing: "border-box" }}>
              <div style={{ fontSize: "28px" }}>{item.icon}</div>
              <h3 style={{ fontSize: "16px", margin: "12px 0 6px", lineHeight: "1.3", color: "#fff" }}>{item.title}</h3>
              <p style={{ fontSize: "12px", lineHeight: "1.5", margin: 0, color: "rgba(255,255,255,0.9)" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: "28px" }}>
        <h2 style={{ fontSize: "22px", margin: "0 0 6px", fontWeight: 900 }}>What makes CHILVO different</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "12px" }}>
          <div style={{ background: "#f8fafc", border: "1px solid #eef2f7", borderRadius: "16px", padding: "14px" }}>
            <div style={{ fontSize: "22px" }}>⚡</div>
            <div style={{ fontWeight: 800, fontSize: "14px", marginTop: "6px" }}>Instant delivery</div>
            <div style={{ fontSize: "12px", color: "#555", lineHeight: "1.5", marginTop: "4px" }}>Download right after payment. No waiting.</div>
          </div>
          <div style={{ background: "#f8fafc", border: "1px solid #eef2f7", borderRadius: "16px", padding: "14px" }}>
            <div style={{ fontSize: "22px" }}>🔒</div>
            <div style={{ fontWeight: 800, fontSize: "14px", marginTop: "6px" }}>Secure checkout</div>
            <div style={{ fontSize: "12px", color: "#555", lineHeight: "1.5", marginTop: "4px" }}>Your payment is safe and protected.</div>
          </div>
          <div style={{ background: "#f8fafc", border: "1px solid #eef2f7", borderRadius: "16px", padding: "14px" }}>
            <div style={{ fontSize: "22px" }}>∞</div>
            <div style={{ fontWeight: 800, fontSize: "14px", marginTop: "6px" }}>Lifetime access</div>
            <div style={{ fontSize: "12px", color: "#555", lineHeight: "1.5", marginTop: "4px" }}>Buy once. Keep it forever.</div>
          </div>
          <div style={{ background: "#f8fafc", border: "1px solid #eef2f7", borderRadius: "16px", padding: "14px" }}>
            <div style={{ fontSize: "22px" }}>✦</div>
            <div style={{ fontWeight: 800, fontSize: "14px", marginTop: "6px" }}>Simple to use</div>
            <div style={{ fontSize: "12px", color: "#555", lineHeight: "1.5", marginTop: "4px" }}>Clean, fast and easy on any phone.</div>
          </div>
        </div>
      </section>

      <section style={{ marginTop: "28px" }}>
        <h2 style={{ fontSize: "22px", margin: "0 0 6px", fontWeight: 900 }}>How CHILVO works</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "12px" }}>
          <div style={{ background: "#f8fafc", borderRadius: "14px", padding: "14px", display: "flex", gap: "12px", alignItems: "center" }}>
            <span style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#111", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, flexShrink: 0 }}>1</span>
            <div><div style={{ fontWeight: 800, fontSize: "14px" }}>Browse</div><div style={{ fontSize: "12px", color: "#555" }}>Find templates, prompts, ebooks, design and music.</div></div>
          </div>
          <div style={{ background: "#f8fafc", borderRadius: "14px", padding: "14px", display: "flex", gap: "12px", alignItems: "center" }}>
            <span style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#111", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, flexShrink: 0 }}>2</span>
            <div><div style={{ fontWeight: 800, fontSize: "14px" }}>Pay securely</div><div style={{ fontSize: "12px", color: "#555" }}>Checkout in seconds with secure payment.</div></div>
          </div>
          <div style={{ background: "#f8fafc", borderRadius: "14px", padding: "14px", display: "flex", gap: "12px", alignItems: "center" }}>
            <span style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#111", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, flexShrink: 0 }}>3</span>
            <div><div style={{ fontWeight: 800, fontSize: "14px" }}>Download instantly</div><div style={{ fontSize: "12px", color: "#555" }}>Access your files from My Account anytime.</div></div>
          </div>
        </div>
      </section>

      <section style={{ marginTop: "28px" }}>
        <h2 style={{ fontSize: "22px", margin: "0 0 6px", fontWeight: 900 }}>Frequently Asked Questions</h2>
        <p style={{ fontSize: "13px", color: "#555555", margin: "0 0 14px", lineHeight: "1.5" }}>
          Tap + to open an answer. Tap − to close it.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.q} style={{ background: "#ffffff", border: "1px solid #e5e5e5", borderRadius: "14px", overflow: "hidden" }}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "14px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
                >
                  <span style={{ fontWeight: 800, fontSize: "14px", lineHeight: "1.4", color: "#111" }}>{faq.q}</span>
                  <span style={{ width: "28px", height: "28px", minWidth: "28px", borderRadius: "50%", background: isOpen ? "#111" : "#f1f5f9", color: isOpen ? "#fff" : "#111", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: 900 }}>
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div style={{ padding: "0 14px 14px", fontSize: "13px", lineHeight: "1.6", color: "#555555" }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div style={{ marginTop: "24px", textAlign: "center" }}>
        <Link to="/shop" style={{ display: "inline-block", background: "#111", color: "#fff", padding: "14px 24px", borderRadius: "999px", fontWeight: 800, fontSize: "14px", textDecoration: "none" }}>
          Start Shopping →
        </Link>
      </div>
    </main>
  );
}
