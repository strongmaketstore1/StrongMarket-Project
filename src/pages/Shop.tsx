import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  shortDescription?: string;
  sellerName?: string;
  storeName?: string;
  merchantName?: string;
  createdAt?: string;
};

const CATS = [
  { id: "all", label: "All" },
  { id: "templates", label: "Templates" },
  { id: "prompt-packs", label: "AI Prompt Packs" },
  { id: "ebooks", label: "Ebooks" },
  { id: "design", label: "Design" },
  { id: "music", label: "Music" },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");
  const [loading, setLoading] = useState(true);

  // Read ?category= from Home links like /shop?category=templates
  useEffect(() => {
    const c = searchParams.get("category");
    if (c && CATS.some((x) => x.id === c)) setCategory(c);
    else if (!c) setCategory("all");
  }, [searchParams]);

  useEffect(() => {
    (async () => {
      try {
        const q = query(collection(db, "products"), where("status", "==", "approved"));
        const snap = await getDocs(q);
        setProducts(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })));
      } catch {}
      setLoading(false);
    })();
  }, []);

  const pickCategory = (id: string) => {
    setCategory(id);
    if (id === "all") setSearchParams({});
    else setSearchParams({ category: id });
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== "all") list = list.filter((p) => p.category === category);
    const s = search.trim().toLowerCase();
    if (s) {
      list = list.filter((p) =>
        [p.name, p.sellerName, p.storeName, p.merchantName, p.shortDescription, p.category]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(s)
      );
    }
    if (sort === "price-low") list.sort((a, b) => a.price - b.price);
    if (sort === "price-high") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "newest") list.sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
    return list;
  }, [products, search, category, sort]);

  const activeLabel = CATS.find((c) => c.id === category)?.label || "All";

  return (
    <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "16px", fontFamily: "Inter, Arial", boxSizing: "border-box" }}>
      <h1 style={{ fontSize: "26px", margin: "4px 0 4px", letterSpacing: "-0.5px" }}>Shop</h1>
      <p style={{ color: "#6b7280", margin: "0 0 18px", fontSize: "14px" }}>Digital products from trusted sellers.</p>

      <div style={{ position: "relative", marginBottom: "14px" }}>
        <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}>🔍</span>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products, sellers..."
          style={{ width: "100%", padding: "13px 14px 13px 42px", borderRadius: "12px", border: "1px solid #e5e7eb", fontSize: "15px", boxSizing: "border-box", outline: "none", background: "#fff" }}
        />
      </div>

      <div style={{ display: "flex", gap: "8px", overflowX: "auto", paddingBottom: "4px", marginBottom: "16px", scrollbarWidth: "none" }}>
        {CATS.map((c) => (
          <button
            key={c.id}
            onClick={() => pickCategory(c.id)}
            style={{
              whiteSpace: "nowrap", padding: "9px 16px", borderRadius: "999px", border: "1px solid",
              borderColor: category === c.id ? "#111827" : "#e5e7eb",
              background: category === c.id ? "#111827" : "#fff",
              color: category === c.id ? "#fff" : "#111827",
              fontSize: "13px", fontWeight: 600, cursor: "pointer",
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "12px 0", borderTop: "1px solid #f3f4f6", borderBottom: "1px solid #f3f4f6", marginBottom: "18px" }}>
        <div>
          <h2 style={{ margin: 0, fontSize: "18px" }}>{activeLabel}</h2>
          <p style={{ margin: "2px 0 0", fontSize: "13px", color: "#6b7280" }}>{filtered.length} product{filtered.length === 1 ? "" : "s"}</p>
        </div>
        <label style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
          <span style={{ fontSize: "13px", fontWeight: 600, color: "#374151", whiteSpace: "nowrap" }}>Sort</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{ padding: "9px 10px", borderRadius: "10px", border: "1px solid #e5e7eb", background: "#fff", fontSize: "13px", fontWeight: 600, cursor: "pointer", outline: "none" }}
          >
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A - Z</option>
          </select>
        </label>
      </div>

      {loading ? (
        <p style={{ color: "#6b7280" }}>Loading products...</p>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "50px 0", color: "#6b7280" }}>
          <p style={{ fontSize: "32px", margin: 0 }}>🔍</p>
          <p style={{ fontWeight: 700, color: "#111827", margin: "10px 0 4px" }}>No products found</p>
          <p style={{ margin: 0, fontSize: "14px" }}>Try a different search or category.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "16px" }}>
          {filtered.map((p) => (
            <Link key={p.id} to={`/product/${p.id}`} style={{ textDecoration: "none", color: "inherit", background: "#fff", border: "1px solid #f3f4f6", borderRadius: "14px", overflow: "hidden" }}>
              <div style={{ aspectRatio: "1 / 1", background: "#f9fafb", overflow: "hidden" }}>
                {p.image && <img src={p.image} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />}
              </div>
              <div style={{ padding: "12px" }}>
                <div style={{ fontWeight: 700, fontSize: "14px", lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", minHeight: "36px" }}>{p.name}</div>
                <div style={{ fontSize: "12px", color: "#6b7280", marginTop: "4px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {p.sellerName || p.storeName || p.merchantName || "CHILVO Seller"}
                </div>
                <div style={{ fontWeight: 800, marginTop: "8px" }}>${Number(p.price || 0).toFixed(2)}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
