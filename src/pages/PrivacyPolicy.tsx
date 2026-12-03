import { useEffect, useState } from "react";

export default function PrivacyPolicy() {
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
  const accent = "#2563eb";

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: "28px" }}>
      <h2 style={{ fontSize: "20px", margin: "0 0 12px", color: text }}>{title}</h2>
      <div style={{ color: subText, fontSize: "15px", lineHeight: 1.7 }}>{children}</div>
    </div>
  );

  return (
    <main style={{ maxWidth: "900px", margin: "0 auto", padding: "24px 16px 60px", fontFamily: "Inter, Arial", background: pageBg, color: text, minHeight: "70vh" }}>
      <div style={{ color: accent, fontWeight: 700, fontSize: "13px", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "8px" }}>CHILVO - Privacy Policy</div>
      <h1 style={{ fontSize: "34px", margin: "0 0 8px", color: text }}>Privacy Policy</h1>
      <p style={{ color: subText, fontSize: "14px", margin: "0 0 20px" }}>Last updated: November 2026</p>
      <p style={{ color: subText, fontSize: "15px", lineHeight: 1.7, margin: "0 0 28px" }}>
        This Privacy Policy explains what information CHILVO collects, how we use it, and what choices you have. By using CHILVO, you agree to this policy.
      </p>

      <Section title="1. Information We Collect">
        <ul style={{ paddingLeft: "20px", margin: 0 }}>
          <li style={{ marginBottom: "10px" }}><strong style={{ color: text }}>Account information:</strong> Your name, email address, and password when you create an account.</li>
          <li style={{ marginBottom: "10px" }}><strong style={{ color: text }}>Order information:</strong> Products you purchase, order history, and download access.</li>
          <li style={{ marginBottom: "10px" }}><strong style={{ color: text }}>Merchant information:</strong> If you apply to become a merchant, the details you provide in your application, and your products and sales.</li>
          <li style={{ marginBottom: "10px" }}><strong style={{ color: text }}>Usage information:</strong> Pages you visit, device and browser type, to improve the site.</li>
        </ul>
      </Section>

      <Section title="2. How We Use Your Information">
        <ul style={{ paddingLeft: "20px", margin: 0 }}>
          <li style={{ marginBottom: "8px" }}>To create and manage your account.</li>
          <li style={{ marginBottom: "8px" }}>To process orders and give you access to your purchases.</li>
          <li style={{ marginBottom: "8px" }}>To provide support and improve CHILVO.</li>
          <li style={{ marginBottom: "8px" }}>To keep the platform safe and prevent fraud.</li>
        </ul>
      </Section>

      <Section title="3. How We Share Information">
        <p style={{ margin: 0 }}>We do not sell your personal information. We share it only with service providers needed to run CHILVO (for example payment processing and hosting), or when required by law.</p>
      </Section>

      <Section title="4. Security">
        <p style={{ margin: 0 }}>We use reasonable measures to protect your information. No method is 100% secure, so please keep your password private and tell us if you notice suspicious activity.</p>
      </Section>

      <Section title="5. Your Choices">
        <p style={{ margin: 0 }}>You can update your account information in your profile, and contact us to request deletion of your account subject to legal and order record requirements.</p>
      </Section>

      <Section title="6. Contact Us">
        <p style={{ margin: 0 }}>Questions about this policy? Contact us through the CHILVO support / contact page.</p>
      </Section>
    </main>
  );
}
