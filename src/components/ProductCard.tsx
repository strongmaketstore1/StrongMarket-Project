import { Link } from "react-router-dom";
import type { Product } from "../types/product";

interface ProductCardProps {
  product: Product;
}

function getCategoryStyle(category: string) {
  const c = (category || "").toLowerCase();
  if (c.includes("template")) return { bg: "#ede9fe", color: "#6d28d9", label: "Templates", emoji: "▦" };
  if (c.includes("prompt")) return { bg: "#ffedd5", color: "#ea580c", label: "AI Prompt Pack", emoji: "✧" };
  if (c.includes("ebook") || c.includes("guide") || c.includes("course")) return { bg: "#d1fae5", color: "#047857", label: "Ebook", emoji: "◩" };
  if (c.includes("design")) return { bg: "#fce7f3", color: "#be185d", label: "Design", emoji: "⬢" };
  if (c.includes("music")) return { bg: "#e0f2fe", color: "#0369a1", label: "Music", emoji: "♫" };
  return { bg: "#f3f4f6", color: "#111827", label: category.replace("-", " "), emoji: "✦" };
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const cat = getCategoryStyle(product.category || "");
  const rating = product.rating ?? 5;
  const reviews = product.reviewCount ?? 0;
  const price = product.price ?? 0;

  return (
    <article
      className="product-card"
      style={{
        background: "#fff",
        borderRadius: "20px",
        overflow: "hidden",
        border: "1px solid #eef2f7",
        boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* IMAGE */}
      <Link to={`/product/${product.id}`} style={{ textDecoration: "none", display: "block" }}>
        <div style={{ width: "100%", height: "210px", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", background: product.image ? "#f8fafc" : "linear-gradient(135deg,#7c3aed,#4f46e5)", position: "relative" }}>
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          ) : (
            <div style={{ textAlign: "center", color: "#fff", padding: "20px" }}>
              <div style={{ fontSize: "48px", marginBottom: "8px" }}>{cat.emoji}</div>
              <div style={{ fontSize: "13px", fontWeight: 800, letterSpacing: "1px", textTransform: "uppercase" }}>{cat.label}</div>
              <div style={{ fontSize: "12px", opacity: 0.9, marginTop: "6px", lineHeight: 1.4 }}>{product.name}</div>
            </div>
          )}

          {/* BADGES */}
          <div style={{ position: "absolute", top: "12px", left: "12px", display: "flex", gap: "6px" }}>
            <span style={{ background: "#111", color: "#fff", fontSize: "10px", fontWeight: 800, padding: "6px 9px", borderRadius: "999px", letterSpacing: "0.5px" }}>
              {product.featured ? "⭐ FEATURED" : "INSTANT DOWNLOAD"}
            </span>
          </div>
          <div style={{ position: "absolute", top: "12px", right: "12px", background: "#fff", borderRadius: "999px", padding: "6px 9px", fontSize: "11px", fontWeight: 800, boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
            ★ {rating.toFixed(1)}
          </div>
        </div>
      </Link>

      {/* INFO */}
      <div className="product-info" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ background: cat.bg, color: cat.color, fontSize: "11px", fontWeight: 800, padding: "5px 10px", borderRadius: "999px", textTransform: "uppercase", letterSpacing: "0.4px" }}>
            {cat.emoji} {cat.label}
          </span>
          <span style={{ fontSize: "12px", color: "#6b7280", fontWeight: 600 }}>
            ★ {rating.toFixed(1)} ({reviews})
          </span>
        </div>

        <h3 style={{ fontSize: "17px", lineHeight: 1.3, margin: 0, color: "#111", fontWeight: 800 }}>
          <Link to={`/product/${product.id}`} style={{ color: "#111", textDecoration: "none" }}>
            {product.name}
          </Link>
        </h3>

        {product.shortDescription && (
          <p style={{ fontSize: "13px", lineHeight: 1.5, color: "#6b7280", margin: 0, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {product.shortDescription}
          </p>
        )}

        {product.merchantId && (
          <p style={{ fontSize: "12px", margin: "2px 0 0", color: "#6b7280" }}>
            Sold by{" "}
            <Link
              to={`/merchant/${product.merchantId}`}
              style={{ color: "#1d4ed8", fontWeight: 700, textDecoration: "none" }}
            >
              Visit Store →
            </Link>
          </p>
        )}

        <div style={{ marginTop: "auto", paddingTop: "10px", borderTop: "1px solid #f3f4f6", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
          <div>
            <div style={{ fontSize: "11px", color: "#9ca3af", fontWeight: 700, letterSpacing: "0.5px" }}>PRICE</div>
            <strong style={{ fontSize: "20px", color: "#111", lineHeight: 1.1 }}>
              {price.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </strong>
            <div style={{ fontSize: "11px", color: "#059669", fontWeight: 700 }}>✓ Instant access</div>
          </div>

          <Link
            to={`/product/${product.id}`}
            style={{ background: "#111", color: "#fff", padding: "11px 14px", borderRadius: "999px", fontSize: "13px", fontWeight: 800, textDecoration: "none", whiteSpace: "nowrap" }}
          >
            View →
          </Link>
        </div>
      </div>
    </article>
  );
}
