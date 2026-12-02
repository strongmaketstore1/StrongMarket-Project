import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  collection,
  getDocs,
} from "firebase/firestore";

import ProductCard from "../components/ProductCard";
import type {
  Product,
} from "../types/product";
import { db } from "../firebase";

type CategoryFilter = "all" | "templates" | "prompt-packs" | "ebooks" | "design" | "music";

type SortOption =
  | "newest"
  | "price-low"
  | "price-high"
  | "name";

const PAGE_SIZE = 12;

const categories: {
  label: string;
  value: CategoryFilter;
  tagline: string;
  icon: string;
  gradient: string;
}[] = [
  { label: "All Products", value: "all", tagline: "Everything in CHILVO", icon: "✦", gradient: "linear-gradient(135deg,#111111,#434343)" },
  { label: "Templates", value: "templates", tagline: "Edit & ship in minutes", icon: "▦", gradient: "linear-gradient(135deg,#7c3aed,#4f46e5)" },
  { label: "AI Prompt Packs", value: "prompt-packs", tagline: "Prompts for content, art & work", icon: "✧", gradient: "linear-gradient(135deg,#f97316,#ea580c)" },
  { label: "Ebooks", value: "ebooks", tagline: "Learn faster. Grow smarter.", icon: "◩", gradient: "linear-gradient(135deg,#059669,#065f46)" },
  { label: "Design", value: "design", tagline: "Designs that look expensive", icon: "⬢", gradient: "linear-gradient(135deg,#db2777,#9333ea)" },
  { label: "Music", value: "music", tagline: "Royalty-free beats & sounds", icon: "♫", gradient: "linear-gradient(135deg,#0ea5e9,#0369a1)" },
];

const sortOptions: {
  label: string;
  value: SortOption;
}[] = [
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price-low" },
  { label: "Price: High to Low", value: "price-high" },
  { label: "Name: A–Z", value: "name" },
];

function getCreatedAtString(p: Product): string {
  const v: any = (p as any).createdAt;
  if (!v) return "";
  if (typeof v === "string") return v;
  if (typeof v.toDate === "function") return v.toDate().toISOString();
  if (v.seconds) return new Date(v.seconds * 1000).toISOString();
  return String(v);
}

function normalizeCategory(raw: any): string {
  if (!raw) return "";
  const s = String(raw).toLowerCase().trim();
  if (s === "template" || s === "templates") return "templates";
  if (s === "prompt-pack" || s === "prompt-packs" || s === "prompt pack" || s === "ai prompt packs") return "prompt-packs";
  if (s === "guide" || s === "guides" || s === "ebook" || s === "ebooks") return "ebooks";
  if (s === "design") return "design";
  if (s === "music") return "music";
  if (s === "course" || s === "courses") return "ebooks";
  if (s === "other") return "templates";
  return s;
}

function isVisible(p: any): boolean {
  if (!p.status) return true;
  return p.status === "approved";
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [pageIndex, setPageIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem("chilvo-theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const check = () => {
      try {
        setIsDark(localStorage.getItem("chilvo-theme") === "dark");
      } catch {}
    };
    window.addEventListener("storage", check);
    const obs = new MutationObserver(check);
    obs.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => {
      window.removeEventListener("storage", check);
      obs.disconnect();
    };
  }, []);

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat === "templates" || cat === "prompt-packs" || cat === "ebooks" || cat === "design" || cat === "music") {
      setSelectedCategory(cat);
    } else if (cat === "all") {
      setSelectedCategory("all");
    } else if (cat === "guides") {
      setSelectedCategory("ebooks");
    }
    const q = searchParams.get("search");
    if (q) setSearchTerm(q);
  }, [searchParams]);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchTerm), 300);
    return () => clearTimeout(t);
  }, [searchTerm]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setLoadError("");
      try {
        const snapshot = await getDocs(collection(db, "products"));
        if (cancelled) return;
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }) as Product);
        setAllProducts(list);
      } catch (error) {
        console.error("Unable to load products:", error);
        if (!cancelled) setLoadError(error instanceof Error ? error.message : String(error));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => { cancelled = true; };
  }, []);

  const search = debouncedSearch.trim().toLowerCase();

  const filteredProducts = allProducts
    .filter((p) => isVisible(p))
    .filter((p) => {
      if (selectedCategory !== "all" && normalizeCategory((p as any).category) !== selectedCategory) return false;
      if (!search) return true;
      return (
        (p.name ?? "").toLowerCase().includes(search) ||
        (p.description ?? "").toLowerCase().includes(search) ||
        (p.category ?? "").toLowerCase().includes(search)
      );
    })
    .sort((a, b) => compareProducts(a, b, sortBy));

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(pageIndex, totalPages - 1);
  const pagedProducts = filteredProducts.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

  const selectedCategoryLabel =
    categories.find((c) => c.value === selectedCategory)?.label ?? "All Products";

  function changeCategory(category: CategoryFilter) {
    setSelectedCategory(category);
    setPageIndex(0);
    if (category === "all") searchParams.delete("category");
    else searchParams.set("category", category);
    setSearchParams(searchParams, { replace: true });
  }

  function changeSearch(value: string) {
    setSearchTerm(value);
    setPageIndex(0);
  }

  function changeSort(value: SortOption) {
    setSortBy(value);
    setPageIndex(0);
  }

  const bg = isDark ? "#0f172a" : "#ffffff";
  const text = isDark ? "#ffffff" : "#111111";
  const subText = isDark ? "#cbd5e1" : "#666666";
  const cardBg = isDark ? "#1e293b" : "#ffffff";

  return (
    <main className="shop-page" style={{ background: bg, color: text, minHeight: "100vh" }}>
      {/* NEW PREMIUM SHOP HERO - matches Homepage */}
      <section style={{ background: "linear-gradient(135deg,#0f172a 0%,#1e1b4b 45%,#4c1d95 100%)", padding: "30px 16px 26px", color: "#fff", borderRadius: "0 0 24px 24px", margin: "0 0 20px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", padding: "6px 12px", borderRadius: "999px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.5px" }}>
          <span>🛍️</span> CHILVO MARKETPLACE • INSTANT ACCESS
        </div>

        <h1 style={{ fontSize: "32px", lineHeight: "1.1", margin: "14px 0 10px", color: "#fff", fontWeight: 900 }}>
          Explore our<br />
          digital <span style={{ background: "linear-gradient(90deg,#facc15,#f97316)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>marketplace.</span>
        </h1>

        <p style={{ fontSize: "14px", lineHeight: "1.6", color: "rgba(255,255,255,0.85)", margin: "0 0 16px" }}>
          Discover useful digital products created to help you learn, create, work, and grow.
        </p>

        <div style={{ display: "flex", gap: "8px" }}>
          <div style={{ flex: 1, background: "rgba(255,255,255,0.1)", borderRadius: "12px", padding: "10px", textAlign: "center" }}>
            <div style={{ fontSize: "16px", fontWeight: 900 }}>⚡ Instant</div>
            <div style={{ fontSize: "11px", opacity: 0.8 }}>Delivery</div>
          </div>
          <div style={{ flex: 1, background: "rgba(255,255,255,0.1)", borderRadius: "12px", padding: "10px", textAlign: "center" }}>
            <div style={{ fontSize: "16px", fontWeight: 900 }}>✓ Secure</div>
            <div style={{ fontSize: "11px", opacity: 0.8 }}>Checkout</div>
          </div>
          <div style={{ flex: 1, background: "rgba(255,255,255,0.1)", borderRadius: "12px", padding: "10px", textAlign: "center" }}>
            <div style={{ fontSize: "16px", fontWeight: 900 }}>∞ Lifetime</div>
            <div style={{ fontSize: "11px", opacity: 0.8 }}>Access</div>
          </div>
        </div>
      </section>

      <section className="shop-content" style={{ padding: "0 16px 32px" }}>
        <div className="shop-search" style={{ width: "100%", maxWidth: "700px", margin: "0 auto 20px" }}>
          <input
            type="search"
            placeholder="Search digital products..."
            style={{ width: "100%", padding: "14px 16px", fontSize: "16px", borderRadius: "12px", border: isDark ? "1px solid #334155" : "1px solid #ddd", background: cardBg, color: text, boxSizing: "border-box" }}
            value={searchTerm}
            onChange={(event) => changeSearch(event.target.value)}
            aria-label="Search digital products"
          />
        </div>

        {/* ALL CARDS ALWAYS COLORED */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "14px", margin: "0 0 28px" }}>
          {categories.map((category) => {
            const isActive = selectedCategory === category.value;
            const count = category.value === "all" ? allProducts.filter(isVisible).length : allProducts.filter((p) => isVisible(p) && normalizeCategory((p as any).category) === category.value).length;
            return (
              <button
                key={category.value}
                type="button"
                onClick={() => changeCategory(category.value)}
                style={{
                  textAlign: "left", cursor: "pointer", padding: "16px", borderRadius: "18px",
                  border: isActive ? "3px solid #fff" : "2px solid rgba(255,255,255,0.25)",
                  outline: isActive ? "2px solid #111" : "none",
                  background: category.gradient, color: "#fff",
                  boxShadow: isActive ? "0 12px 24px rgba(0,0,0,0.25)" : "0 6px 14px rgba(0,0,0,0.12)",
                  transform: isActive ? "scale(1.02)" : "scale(1)",
                  transition: "all 0.2s"
                }}
              >
                <div style={{ fontSize: "28px", marginBottom: "10px" }}>{category.icon}</div>
                <div style={{ fontWeight: 800, fontSize: "16px", lineHeight: 1.2 }}>{category.label}</div>
                <div style={{ fontSize: "13px", opacity: 0.9, marginTop: "4px", lineHeight: 1.4 }}>{category.tagline}</div>
                <div style={{ fontSize: "12px", fontWeight: 700, marginTop: "12px", opacity: 0.95 }}>{count} products →</div>
              </button>
            );
          })}
        </div>

        <div className="shop-sort">
          <label htmlFor="product-sort" style={{ color: text }}>Sort products</label>
          <select
            id="product-sort"
            value={sortBy}
            onChange={(event) => changeSort(event.target.value as SortOption)}
            style={{ background: cardBg, color: text, border: isDark ? "1px solid #334155" : "1px solid #ddd" }}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>

        <div className="shop-results">
          <div className="results-heading">
            <h2 style={{ color: text }}>{selectedCategoryLabel}</h2>
            <span style={{ color: subText }}>
              {loading ? "Loading products..." : `${filteredProducts.length} products · Page ${safePage + 1} of ${totalPages}`}
            </span>
          </div>

          {loadError && <p role="alert" style={{ color: "#f87171" }}>{loadError}</p>}

          {!loadError && !loading && filteredProducts.length === 0 && (
            <p style={{ color: subText }}>No products found.</p>
          )}

          <div className="product-grid">
            {pagedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {!loading && !loadError && filteredProducts.length > PAGE_SIZE && (
            <div className="shop-pagination">
              <button type="button" onClick={() => setPageIndex(Math.max(0, safePage - 1))} disabled={safePage === 0} style={{ background: cardBg, color: text }}>
                Previous
              </button>
              <span style={{ color: text }}>Page {safePage + 1} of {totalPages}</span>
              <button type="button" onClick={() => setPageIndex(Math.min(totalPages - 1, safePage + 1))} disabled={safePage >= totalPages - 1} style={{ background: cardBg, color: text }}>
                Next
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function compareProducts(a: Product, b: Product, sortBy: SortOption): number {
  switch (sortBy) {
    case "price-low":
      return a.price - b.price;
    case "price-high":
      return b.price - a.price;
    case "name":
      return a.name.localeCompare(b.name);
    case "newest":
    default:
      return getCreatedAtString(b).localeCompare(getCreatedAtString(a));
  }
}
