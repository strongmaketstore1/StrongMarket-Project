import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function About() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return document.body.classList.contains("dark-mode") || localStorage.getItem("chilvo-theme") === "dark";
    } catch { return false; }
  });
  useEffect(() => {
    const update = () => {
      try { setIsDark(document.body.classList.contains("dark-mode") || localStorage.getItem("chilvo-theme") === "dark"); } catch {}
    };
    update();
    const obs = new MutationObserver(update);
    obs.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("storage", update);
    return () => { obs.disconnect(); window.removeEventListener("storage", update); };
  }, []);

  const pageBg = isDark ? "#0f172a" : "#ffffff";
  const text = isDark ? "#ffffff" : "#111111";
  const subText = isDark ? "#cbd5e1" : "#6b7280";
  const cardBg = isDark ? "#1e293b" : "#f9fafb";
  const cardBorder = isDark ? "#334155" : "#e5e7eb";
  const btnOutlineBg = isDark ? "transparent" : "#ffffff";
  const btnOutlineText = isDark ? "#ffffff" : "#111111";

  return (
    <main style={{ maxWidth: "900px", margin: "0 auto", padding: "24px 16px 60px", fontFamily: "Inter, Arial", background: pageBg, color: text, minHeight: "70vh" }}>
      <h1 style={{ fontSize: "34px", lineHeight: 1.15, letterSpacing: "-0.5px", margin: "0 0 16px", color: text }}>
        Premium digital<br />products. Simple.<br />Accessible. Instant.
      </h1>
      <p style={{ color: subText, fontSize: "16px", lineHeight: 1.6, margin: "0 0 32px" }}>
        CHILVO is a digital marketplace for templates, AI prompt packs, and guides designed for modern life and business. No shipping, no waiting - you get instant access after purchase.
      </p>

      <h2 style={{ fontSize: "22px", margin: "0 0 12px", color: text }}>What we do</h2>
      <ul style={{ color: subText, fontSize: "15px", lineHeight: 1.7, paddingLeft: "20px", margin: "0 0 28px" }}>
        <li style={{ marginBottom: "10px" }}><strong style={{ color: text }}>Templates</strong> - Ready-to-use templates for work, content, and projects.</li>
        <li style={{ marginBottom: "10px" }}><strong style={{ color: text }}>AI Prompt Packs</strong> - Ready-to-use prompts for smarter, faster workflows.</li>
        <li style={{ marginBottom: "10px" }}><strong style={{ color: text }}>Guides</strong> - Practical knowledge for personal and professional growth.</li>
      </ul>

      <h2 style={{ fontSize: "22px", margin: "0 0 12px", color: text }}>Why CHILVO?</h2>
      <p style={{ color: subText, fontSize: "15px", lineHeight: 1.6, margin: "0 0 24px" }}>
        Curated resources. Instant delivery. Secure checkout. And a place for merchants to sell their own digital products.
      </p>

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "40px" }}>
        <Link to="/shop" style={{ background: "#2563eb", color: "#fff", padding: "12px 20px", borderRadius: "10px", textDecoration: "none", fontWeight: 600, fontSize: "15px" }}>Explore Products</Link>
        <Link to="/become-merchant" style={{ background: btnOutlineBg, color: btnOutlineText, padding: "12px 20px", borderRadius: "10px", textDecoration: "none", fontWeight: 600, fontSize: "15px", border: `1px solid ${isDark ? "#ffffff" : "#111111"}` }}>Become a Merchant</Link>
      </div>

      <h2 style={{ fontSize: "22px", margin: "0 0 16px", color: text }}>Frequently Asked Questions</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {[
          { q: "How do I receive my product?", a: "Instantly after checkout. Your download link appears in your account and order confirmation." },
          { q: "Can I sell on CHILVO?", a: "Yes. Apply to become a merchant, upload your digital product, and start selling." },
          { q: "What payment methods do you accept?", a: "Secure checkout with card and other supported payment methods at checkout." },
        ].map((f) => (
          <div key={f.q} style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: "12px", padding: "16px" }}>
            <div style={{ fontWeight: 700, color: text, fontSize: "15px", marginBottom: "6px" }}>{f.q}</div>
            <div style={{ color: subText, fontSize: "14px", lineHeight: 1.6 }}>{f.a}</div>
          </div>
        ))}
      </div>
    </main>
  );
}
