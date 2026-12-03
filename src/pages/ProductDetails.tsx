import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useCart } from "../context/CartContext";
import type { Product } from "../types/product";

const slug = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function ProductDetails() {
  const { productId } = useParams<{ productId: string }>();
  const id = productId;
  const navigate = useNavigate();
  const cart: any = useCart();
  const addItem = cart.addToCart || cart.addItem || cart.add || cart.addProduct;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const [seller, setSeller] = useState("CHILVO Seller");

  const [isDark, setIsDark] = useState(() => {
    try { return localStorage.getItem("chilvo-theme") === "dark"; } catch { return false; }
  });
  useEffect(() => {
    const check = () => { try { setIsDark(localStorage.getItem("chilvo-theme") === "dark"); } catch {} };
    window.addEventListener("storage", check);
    return () => window.removeEventListener("storage", check);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const timeout = setTimeout(() => { if (!cancelled) setLoading(false); }, 8000);
    async function load() {
      if (!id) return;
      setLoading(true);
      try {
        const snap = await getDoc(doc(db, "products", id));
        if (cancelled) return;
        if (snap.exists()) {
          setProduct({ id: snap.id, ...(snap.data() as any) } as Product);
          setLoading(false);
          return;
        }
        const all = await getDocs(collection(db, "products"));
        if (cancelled) return;
        const found = all.docs.find((d) => {
          const data: any = d.data();
          const name = (data.name || data.title || "").toString();
          return d.id === id || name === id || slug(name) === slug(decodeURIComponent(id));
        });
        if (found) setProduct({ id: found.id, ...(found.data() as any) } as Product);
        else setProduct(null);
      } catch (e) { console.error(e); if (!cancelled) setProduct(null); }
      finally { if (!cancelled) setLoading(false); }
    }
    void load();
    return () => { cancelled = true; clearTimeout(timeout); };
  }, [id]);

  // SOLD BY - a UID is not a name. Use real name, else merchantEmail, else CHILVO Seller
  const looksLikeUid = (s: any) => typeof s === "string" && s.length >= 20 && !s.includes(" ") && !s.includes("@") && /^[A-Za-z0-9_-]+$/.test(s);
  const prettyEmail = (email: string) => email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, c => c.toUpperCase());

  useEffect(() => {
    if (!product) return;
    const direct = (product as any).sellerName || (product as any).storeName || (product as any).shopName || (product as any).merchantName;
    if (direct && !looksLikeUid(direct)) { setSeller(direct); return; }
    const mid = (product as any).merchantId || (product as any).sellerId || (looksLikeUid(direct) ? direct : "");
    const emailFallback = (product as any).merchantEmail ? prettyEmail((product as any).merchantEmail) : "";
    if (!mid) { setSeller(emailFallback || "CHILVO Seller"); return; }
    setSeller(emailFallback || "CHILVO Seller");
    getDoc(doc(db, "users", mid)).then((s) => {
      if (s.exists()) {
        const d: any = s.data();
        const name = d.storeName || d.shopName || d.businessName || d.displayName || d.name || d.store;
        if (name && !looksLikeUid(name)) setSeller(name);
        else if (d.email) setSeller(prettyEmail(d.email));
      }
    }).catch(() => {});
  }, [product]);

  if (loading) return <div style={{ padding: "40px 16px", textAlign: "center" }}>Loading product...</div>;
  if (!product) return <div style={{ padding: "40px 16px", textAlign: "center" }}>Product not found.<br/>ID: {id}<br/><br/><Link to="/shop">Back to Shop</Link></div>;

  const price = typeof product.price === "number" ? product.price : Number((product as any).price || 0);
  const rating = (product as any).rating ?? 5.0;
  const reviews = (product as any).reviewCount ?? 0;
  const category = ((product as any).category || "Templates").toString();
  const image = (product as any).image || (product as any).imageUrl || "";
  const desc = (product as any).description || (product as any).shortDescription || "A complete digital product from CHILVO. Instant download after payment.";

  const bg = isDark ? "#0f172a" : "#f8fafc";
  const cardBg = isDark ? "#1e293b" : "#ffffff";
  const text = isDark ? "#ffffff" : "#111111";
  const subText = isDark ? "#cbd5e1" : "#666666";

  const handleAdd = () => {
    if (addItem) {
      addItem({ id: product.id, name: product.name, price, imageUrl: image, image, quantity: 1 } as any);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };
  const handleBuyNow = () => { handleAdd(); navigate("/cart"); };

  return (
    <main style={{ background: bg, color: text, minHeight: "100vh", paddingBottom: "32px" }}>
      <div style={{ padding: "16px", display: "flex", alignItems: "center", gap: "12px" }}>
        <button onClick={() => navigate(-1)} style={{ background: cardBg, border: "1px solid #e5e7eb", borderRadius: "999px", padding: "8px 14px", cursor: "pointer", color: text, fontWeight: 700 }}>← Back</button>
        <span style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", color: "#fff", padding: "6px 12px", borderRadius: "999px", fontSize: "11px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.5px" }}>{category}</span>
      </div>
      <div style={{ padding: "0 16px" }}>
        <div style={{ background: "linear-gradient(135deg,#0f172a,#1e1b4b,#4c1d95)", borderRadius: "20px", padding: "16px", position: "relative", overflow: "hidden" }}>
          <span style={{ position: "absolute", top: "12px", left: "12px", background: "#000", color: "#fff", padding: "6px 10px", borderRadius: "999px", fontSize: "11px", fontWeight: 800, zIndex: 2 }}>⚡ INSTANT DOWNLOAD</span>
          <span style={{ position: "absolute", top: "12px", right: "12px", background: "#fff", color: "#111", padding: "6px 10px", borderRadius: "999px", fontSize: "12px", fontWeight: 800, zIndex: 2 }}>★ {Number(rating).toFixed(1)}</span>
          {image ? (
            <img src={image} alt={product.name} style={{ width: "100%", height: "280px", objectFit: "contain", borderRadius: "12px", background: "#fff", display: "block" }} />
          ) : (
            <div style={{ height: "280px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "60px", background: "#fff", borderRadius: "12px" }}>📦</div>
          )}
        </div>
      </div>
      <div style={{ padding: "16px" }}>
        <h1 style={{ fontSize: "28px", lineHeight: "1.15", margin: "0 0 8px", fontWeight: 900 }}>{product.name}</h1>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", color: subText, marginBottom: "14px" }}>
          <span style={{ color: "#f59e0b" }}>★★★★★</span>
          <b style={{ color: text }}>{Number(rating).toFixed(1)}</b>
          <span>({reviews} reviews)</span>
          <span>•</span>
          <span>⚡ Instant access</span>
        </div>
        <p style={{ fontSize: "15px", lineHeight: "1.6", color: subText, margin: "0 0 16px" }}>{desc}</p>
        <div style={{ background: cardBg, border: "1px solid #e5e7eb", borderRadius: "18px", padding: "16px", boxShadow: "0 8px 20px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
            <span style={{ fontSize: "32px", fontWeight: 900 }}>${price.toFixed(2)}</span>
            <span style={{ fontSize: "13px", color: "#16a34a", fontWeight: 700 }}>✓ Instant access</span>
          </div>
          <div style={{ fontSize: "12px", color: subText, margin: "4px 0 14px" }}>One-time payment • Lifetime access • No shipping</div>
          <button onClick={handleAdd} style={{ width: "100%", padding: "14px", borderRadius: "12px", border: "none", background: "#111", color: "#fff", fontSize: "16px", fontWeight: 800, cursor: "pointer" }}>
            {added ? "✓ Added to Cart!" : "Add to Cart"}
          </button>
          <button onClick={handleBuyNow} style={{ width: "100%", padding: "14px", borderRadius: "12px", border: "none", background: "linear-gradient(90deg,#facc15,#f97316)", color: "#111", fontSize: "16px", fontWeight: 900, cursor: "pointer", marginTop: "10px" }}>
            Buy Now →
          </button>
          <div style={{ display: "flex", gap: "8px", marginTop: "14px" }}>
            <div style={{ flex: 1, background: isDark ? "#0f172a" : "#f8fafc", borderRadius: "10px", padding: "10px", textAlign: "center", fontSize: "12px" }}><b>⚡ Instant</b><br />Delivery</div>
            <div style={{ flex: 1, background: isDark ? "#0f172a" : "#f8fafc", borderRadius: "10px", padding: "10px", textAlign: "center", fontSize: "12px" }}><b>✓ Secure</b><br />Checkout</div>
            <div style={{ flex: 1, background: isDark ? "#0f172a" : "#f8fafc", borderRadius: "10px", padding: "10px", textAlign: "center", fontSize: "12px" }}><b>∞ Lifetime</b><br />Access</div>
          </div>
        </div>
        <div style={{ background: cardBg, border: "1px solid #e5e7eb", borderRadius: "18px", padding: "16px", marginTop: "14px" }}>
          <div style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "1px", color: "#2563eb", marginBottom: "6px" }}>SOLD BY</div>
          <div style={{ fontSize: "20px", fontWeight: 900, wordBreak: "break-word", overflowWrap: "anywhere" }}>{seller}</div>
          <div style={{ fontSize: "13px", color: subText, margin: "4px 0 12px" }}>Digital products on CHILVO</div>
          <Link to={`/merchant/${(product as any).merchantId || (product as any).sellerId || ""}`} style={{ display: "inline-block", border: "1px solid #ddd", padding: "10px 16px", borderRadius: "999px", color: text, textDecoration: "none", fontWeight: 700 }}>Visit Store →</Link>
        </div>
        <div style={{ marginTop: "20px" }}>
          <h2 style={{ fontSize: "22px", margin: "0 0 8px" }}>About this product</h2>
          <p style={{ fontSize: "15px", lineHeight: "1.7", color: subText }}>{desc}</p>
        </div>
      </div>
    </main>
  );
}
