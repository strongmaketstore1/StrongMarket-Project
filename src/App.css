import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from "react-router-dom";
import "./App.css";
import logo from "./assets/chilvo-logo.png";

// --- TYPES ---
type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  description: string;
  rating: number;
  reviews: number;
  image: string;
  seller: string;
  sellerEmail?: string;
  featured?: boolean;
  isNew?: boolean;
};

type User = {
  name: string;
  email: string;
  password: string;
  role: "buyer" | "seller" | "admin";
  storeName?: string;
  isApproved?: boolean;
  bio?: string;
  avatar?: string;
};

// --- DATA ---
const initialProducts: Product[] = [
  { id: 1, name: "Notion Productivity Masterclass", category: "Courses", price: 15000, oldPrice: 25000, description: "Master Notion from zero to pro. Build dashboards, track goals, and organize your entire life and business in one place.", rating: 4.9, reviews: 214, image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80", seller: "Chilvo Academy", sellerEmail: "academy@chilvo.com", featured: true, isNew: true },
  { id: 2, name: "AI Prompt Engineering Pack (500+ Prompts)", category: "Templates", price: 8000, oldPrice: 15000, description: "500+ tested prompts for business, content, coding, and marketing. Copy, paste, and get better results from ChatGPT instantly.", rating: 4.8, reviews: 189, image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80", seller: "PromptLab", sellerEmail: "hello@promptlab.com", featured: true },
  { id: 3, name: "Instagram Growth Ebook 2026", category: "Ebooks", price: 5000, oldPrice: 12000, description: "The complete guide to growing on Instagram in 2026. Reels strategy, hooks, and content calendar included.", rating: 4.7, reviews: 156, image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80", seller: "GrowthHub", sellerEmail: "hi@growthhub.com", featured: true },
  { id: 4, name: "Lo-Fi Beats Pack (20 Royalty-Free Beats)", category: "Music", price: 12000, description: "20 high-quality lo-fi beats for your YouTube videos, podcasts, and content. 100% royalty-free, commercial use allowed.", rating: 4.9, reviews: 98, image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80", seller: "BeatMaker NG", sellerEmail: "beats@beatmaker.com", featured: true },
  { id: 5, name: "Canva Template Bundle (200+ Designs)", category: "Templates", price: 10000, oldPrice: 18000, description: "200+ professional Canva templates for social media, presentations, and business. Just edit and post.", rating: 4.8, reviews: 342, image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80", seller: "DesignStudio", sellerEmail: "hello@designstudio.com", featured: false },
  { id: 6, name: "Freelancing Starter Course", category: "Courses", price: 20000, oldPrice: 35000, description: "Learn how to get your first 10 clients on Upwork and Fiverr. Includes proposal templates and pricing guide.", rating: 4.9, reviews: 267, image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80", seller: "Chilvo Academy", sellerEmail: "academy@chilvo.com", featured: false },
  { id: 7, name: "Crypto Trading Basics Ebook", category: "Ebooks", price: 7000, oldPrice: 14000, description: "Learn crypto trading safely. Understand charts, risk management, and how to avoid scams.", rating: 4.6, reviews: 178, image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800&q=80", seller: "CryptoEdu", sellerEmail: "hello@cryptoedu.com", featured: false },
  { id: 8, name: "Afrobeats Drum Kit (500+ Sounds)", category: "Music", price: 9000, description: "500+ premium Afrobeats drum sounds, loops, and one-shots. Used by top producers in Lagos and Accra.", rating: 4.8, reviews: 145, image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80", seller: "BeatMaker NG", sellerEmail: "beats@beatmaker.com", featured: false, isNew: true },
];

const categories = ["All", "Courses", "Ebooks", "Templates", "Music", "Software"];

function getStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch { return fallback; }
}
function setStored(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

// --- FAQ DATA - 8 QUESTIONS ---
const faqs = [
  { q: "How do I receive my product?", a: "Instantly after checkout. Your download link appears in your account and order confirmation. No shipping, no waiting." },
  { q: "Can I sell on CHILVO?", a: "Yes. Apply to become a merchant, upload your digital product, and start selling. You keep most of your earnings." },
  { q: "What payment methods do you accept?", a: "Secure checkout with card and other supported payment methods at checkout." },
  { q: "Do I need an account to buy?", a: "Yes, a free account helps you access your downloads anytime. If you lose your link, just login and download again from My Account." },
  { q: "How long do I have access to my product?", a: "Lifetime access. Once you buy it, it is yours forever. You can download it anytime from your account." },
  { q: "What if my download does not work?", a: "Contact us from My Account and we will resend your link or help you fix it. We will not leave you stranded." },
  { q: "Can I get a refund?", a: "If your product is broken or not as described, contact us within 7 days and we will review your refund request." },
  { q: "How do merchants get paid?", a: "Merchants earn from every sale on CHILVO. Payouts are processed to your account after your sale is confirmed." },
  { q: "Can I use CHILVO on my phone?", a: "Yes. CHILVO works fully on phone, tablet and computer. No app needed, just open the site in your browser." },
];

function App() {
  const [products] = useState<Product[]>(() => getStored("chilvo-products", initialProducts));
  const [cart, setCart] = useState<number[]>(() => getStored("chilvo-cart", []));
  const [user, setUser] = useState<User | null>(() => getStored("chilvo-user", null));
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => getStored("chilvo-dark", false));
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => { setStored("chilvo-cart", cart); }, [cart]);
  useEffect(() => { setStored("chilvo-user", user); }, [user]);
  useEffect(() => {
    setStored("chilvo-dark", darkMode);
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  const addToCart = (id: number) => setCart((c) => [...c, id]);
  const cartCount = cart.length;

  const pageStyle: React.CSSProperties = { minHeight: "100vh", background: darkMode ? "#0f172a" : "#f8fafc", color: darkMode ? "#fff" : "#111827" };
  const cardStyle: React.CSSProperties = { background: darkMode ? "#1e293b" : "#fff", border: darkMode ? "1px solid #334155" : "1px solid #e5e7eb", borderRadius: "16px", padding: "20px" };
  const inputStyle: React.CSSProperties = { width: "100%", padding: "13px 14px", borderRadius: "10px", border: darkMode ? "1px solid #334155" : "1px solid #d1d5db", background: darkMode ? "#0f172a" : "#fff", color: darkMode ? "#fff" : "#111827", fontSize: "15px", outline: "none", boxSizing: "border-box" };
  const labelStyle: React.CSSProperties = { display: "block", fontSize: "13px", fontWeight: 700, marginBottom: "6px", color: darkMode ? "#e2e8f0" : "#374151" };

  const navLinkStyle: React.CSSProperties = {
    display: "flex", alignItems: "center", gap: "16px", padding: "14px 16px", minHeight: "52px",
    fontSize: "16px", fontWeight: 500, color: darkMode ? "#ffffff" : "#111827",
    background: darkMode ? "#1e293b" : "#ffffff", borderBottom: darkMode ? "1px solid #334155" : "1px solid #eef2f7",
    textDecoration: "none", width: "100%", boxSizing: "border-box",
  };

  return (
    <BrowserRouter>
      <div className="app" style={{ background: darkMode ? "#0f172a" : "#f8fafc", color: darkMode ? "#fff" : "#111827" }}>
        <header className="navbar" style={{ background: darkMode ? "#0f172a" : "#fff", borderBottom: darkMode ? "1px solid #334155" : "1px solid #e5e7eb", position: "relative" }}>
          <Link to="/" className="logo" onClick={() => setMobileNavOpen(false)}>
            <img src={logo} alt="CHILVO" />
          </Link>
          <div className="nav-actions">
            <button className="search-btn" onClick={() => setSearchOpen(!searchOpen)} style={{ background: "transparent", border: "none", fontSize: "20px" }}>🔍</button>
            <Link to="/cart" className="cart-btn" style={{ background: "transparent", border: "none", color: darkMode ? "#fff" : "#111", fontSize: "20px", textDecoration: "none" }}>
              🛒 {cartCount > 0 && <span style={{ background: "#2563eb", color: "#fff", fontSize: "11px", padding: "2px 6px", borderRadius: "999px" }}>{cartCount}</span>}
            </Link>
            <button onClick={() => setDarkMode(!darkMode)} style={{ background: "transparent", border: "none", fontSize: "20px" }}>{darkMode ? "☀️" : "🌙"}</button>
            <button className="mobile-menu-btn" onClick={() => setMobileNavOpen(!mobileNavOpen)}>☰</button>
          </div>
          <nav id="chilvo-mobile-navigation" className={mobileNavOpen ? "mobile-nav-open" : ""} style={{
            display: mobileNavOpen ? "flex" : "none", flexDirection: "column", position: "absolute", top: "100%", left: 0, right: 0, width: "100%",
            background: darkMode ? "#0f172a" : "#f8fafc", padding: "12px 12px 24px", gap: 0, zIndex: 1000, maxHeight: "75vh", overflowY: "auto",
            boxShadow: "0 12px 20px rgba(0,0,0,0.1)", boxSizing: "border-box"
          }}>
            <Link to="/" style={navLinkStyle} onClick={() => setMobileNavOpen(false)}><span>🏠</span><span>Home</span></Link>
            <Link to="/shop" style={navLinkStyle} onClick={() => setMobileNavOpen(false)}><span>🛍️</span><span>Shop</span></Link>
            <Link to="/categories" style={navLinkStyle} onClick={() => setMobileNavOpen(false)}><span>📂</span><span>Categories</span></Link>
            <Link to="/account" style={navLinkStyle} onClick={() => setMobileNavOpen(false)}><span>👤</span><span>My Account</span></Link>
            <Link to="/merchant" style={navLinkStyle} onClick={() => setMobileNavOpen(false)}><span>🏪</span><span>Merchant Dashboard</span></Link>
            <Link to="/become-seller" style={navLinkStyle} onClick={() => setMobileNavOpen(false)}><span>💼</span><span>Become a Seller</span></Link>
            {user ? (
              <button onClick={() => { setUser(null); setMobileNavOpen(false); }} style={{ ...navLinkStyle, border: "none", textAlign: "left", cursor: "pointer", borderBottom: "none" }}><span>🚪</span><span>Sign Out ({user.name})</span></button>
            ) : (
              <>
                <Link to="/login" style={navLinkStyle} onClick={() => setMobileNavOpen(false)}><span>🔑</span><span>Login</span></Link>
                <Link to="/signup" style={{ ...navLinkStyle, borderBottom: "none" }} onClick={() => setMobileNavOpen(false)}><span>✨</span><span>Sign Up</span></Link>
              </>
            )}
          </nav>
        </header>

        {searchOpen && (
          <div style={{ padding: "12px 5%", background: darkMode ? "#1e293b" : "#fff", borderBottom: "1px solid #e5e7eb" }}>
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search products..." style={inputStyle} />
          </div>
        )}

        <Routes>
          <Route path="/" element={<HomePage products={products} addToCart={addToCart} darkMode={darkMode} />} />
          <Route path="/shop" element={<ShopPage products={products} addToCart={addToCart} searchQuery={searchQuery} darkMode={darkMode} />} />
          <Route path="/categories" element={<ShopPage products={products} addToCart={addToCart} searchQuery={searchQuery} darkMode={darkMode} />} />
          <Route path="/product/:id" element={<ProductPage products={products} addToCart={addToCart} darkMode={darkMode} />} />
          <Route path="/cart" element={<CartPage cart={cart} products={products} setCart={setCart} darkMode={darkMode} />} />
          <Route path="/account" element={<AccountPage user={user} setUser={setUser} darkMode={darkMode} inputStyle={inputStyle} labelStyle={labelStyle} cardStyle={cardStyle} />} />
          <Route path="/login" element={<AuthPage mode="login" setUser={setUser} darkMode={darkMode} inputStyle={inputStyle} labelStyle={labelStyle} cardStyle={cardStyle} />} />
          <Route path="/signup" element={<AuthPage mode="signup" setUser={setUser} darkMode={darkMode} inputStyle={inputStyle} labelStyle={labelStyle} cardStyle={cardStyle} />} />
          <Route path="/merchant" element={<MerchantPage user={user} products={products} darkMode={darkMode} cardStyle={cardStyle} />} />
          <Route path="/become-seller" element={<BecomeSellerPage user={user} setUser={setUser} darkMode={darkMode} inputStyle={inputStyle} labelStyle={labelStyle} cardStyle={cardStyle} />} />
          <Route path="*" element={<div style={{ padding: "60px 5%", textAlign: "center" }}><h1>Page not found</h1><Link to="/">Go Home</Link></div>} />
        </Routes>

        <footer style={{ background: "#111827", color: "#fff", padding: "40px 6%", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "20px" }}>
          <div><strong>CHILVO</strong><p style={{ color: "#9ca3af" }}>Nigeria's marketplace for digital products.</p></div>
          <div><p style={{ color: "#9ca3af" }}>© 2026 CHILVO. All rights reserved.</p></div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

// --- HOME PAGE WITH WHAT WE DO + FAQ ACCORDION ---
function HomePage({ products, addToCart, darkMode }: { products: Product[]; addToCart: (id: number) => void; darkMode: boolean }) {
  const featured = products.filter((p) => p.featured);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div>
      <section className="hero" style={{ background: darkMode ? "#0f172a" : "#fff" }}>
        <div style={{ background: "linear-gradient(135deg, #0066FF 0%, #0047B3 45%, #002D7A 100%)", borderRadius: "24px", padding: "32px", color: "#fff" }}>
          <p style={{ color: "#93c5fd", fontWeight: 800, fontSize: "13px", letterSpacing: "0.14em" }}>CHILVO MARKETPLACE</p>
          <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", lineHeight: 1, margin: "12px 0" }}>Buy & Sell<br />Digital Products<br />In Nigeria</h1>
          <p style={{ color: "#dbeafe", lineHeight: 1.7 }}>Courses, ebooks, templates, music & more — from trusted Nigerian creators. AI prompt packs, and guides designed for modern life and business. No shipping, no waiting - you get instant access after purchase.</p>
          <div style={{ display: "flex", gap: "10px", marginTop: "20px", flexWrap: "wrap" }}>
            <Link to="/shop" style={{ background: "#fff", color: "#0047B3", padding: "13px 20px", borderRadius: "10px", fontWeight: 800, textDecoration: "none" }}>Browse Shop</Link>
            <Link to="/become-seller" style={{ background: "transparent", color: "#fff", border: "1px solid #fff", padding: "13px 20px", borderRadius: "10px", fontWeight: 800, textDecoration: "none" }}>Become a Seller</Link>
          </div>
        </div>
        <div className="hero-card" style={{ background: "#111827" }}>
          <p>FEATURED</p>
          <h2>Learn. Create. Earn.</h2>
          <span>Top-rated digital products from Nigerian creators.</span>
        </div>
      </section>

      {/* WHAT WE DO - NOW WITH EBOOKS + MUSIC */}
      <section style={{ padding: "40px 6%", background: darkMode ? "#0f172a" : "#fff" }}>
        <h2 style={{ fontSize: "28px", margin: "0 0 16px" }}>What we do</h2>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "14px", color: darkMode ? "#cbd5e1" : "#667085", lineHeight: 1.7, fontSize: "16px" }}>
          <li><strong style={{ color: darkMode ? "#fff" : "#111827" }}>Templates</strong> - Ready-to-use templates for work, content, and projects.</li>
          <li><strong style={{ color: darkMode ? "#fff" : "#111827" }}>AI Prompt Packs</strong> - Ready-to-use prompts for smarter, faster workflows.</li>
          <li><strong style={{ color: darkMode ? "#fff" : "#111827" }}>Guides</strong> - Practical knowledge for personal and professional growth.</li>
          <li><strong style={{ color: darkMode ? "#fff" : "#111827" }}>Ebooks</strong> - Learn anything fast. Business, growth, crypto, freelancing and more — read on your phone anytime.</li>
          <li><strong style={{ color: darkMode ? "#fff" : "#111827" }}>Music</strong> - Beats, drum kits and sounds for creators. Lo-fi, Afrobeats and more — royalty-free for your content.</li>
        </ul>
      </section>

      <section style={{ padding: "20px 6% 40px", background: darkMode ? "#0f172a" : "#fff" }}>
        <h2 style={{ fontSize: "28px", margin: "0 0 12px" }}>Why CHILVO?</h2>
        <p style={{ color: darkMode ? "#cbd5e1" : "#667085", lineHeight: 1.7, maxWidth: "650px" }}>Curated resources. Instant delivery. Secure checkout. And a place for merchants to sell their own digital products.</p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "20px" }}>
          <Link to="/shop" style={{ background: "#2563eb", color: "#fff", padding: "14px 22px", borderRadius: "10px", fontWeight: 800, textDecoration: "none" }}>Explore Products</Link>
          <Link to="/become-seller" style={{ background: "transparent", color: darkMode ? "#fff" : "#111827", border: "1px solid #111827", padding: "14px 22px", borderRadius: "10px", fontWeight: 800, textDecoration: "none" }}>Become a Merchant</Link>
        </div>
      </section>

      <section className="categories" style={{ background: darkMode ? "#0f172a" : "#f8fafc" }}>
        <div className="section-heading"><h2>Shop by Category</h2><p>Find what you need, fast.</p></div>
        <div className="category-grid">
          {["Courses", "Ebooks", "Templates", "Music"].map((c) => (
            <Link key={c} to="/shop" className="category-card" style={{ background: darkMode ? "#1e293b" : "#fff", textDecoration: "none" }}><span>{c.toUpperCase()}</span><h3>{c}</h3><p>Explore {c.toLowerCase()} from Nigerian creators.</p></Link>
          ))}
        </div>
      </section>

      <section className="featured" style={{ background: darkMode ? "#0f172a" : "#f8fafc" }}>
        <div className="section-heading"><h2>Featured Products</h2><p>Best sellers this week.</p></div>
        <div className="product-grid">
          {featured.map((p) => (
            <div key={p.id} className="product-card" style={{ background: darkMode ? "#1e293b" : "#fff" }}>
              <Link to={`/product/${p.id}`}><div className="product-image"><img src={p.image} alt={p.name} /></div></Link>
              <div className="product-info"><span>{p.category.toUpperCase()}</span><h3><Link to={`/product/${p.id}`} style={{ textDecoration: "none" }}>{p.name}</Link></h3><p>{p.description.slice(0, 80)}...</p><div className="product-bottom"><strong>₦{p.price.toLocaleString()}</strong><button onClick={() => addToCart(p.id)}>Add to Cart</button></div></div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ - WITH + BUTTON TO OPEN */}
      <section style={{ padding: "40px 6% 80px", background: darkMode ? "#0f172a" : "#fff" }}>
        <h2 style={{ fontSize: "28px", margin: "0 0 20px" }}>Frequently Asked Questions</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {faqs.map((f, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={i} style={{ background: darkMode ? "#1e293b" : "#f8fafc", border: darkMode ? "1px solid #334155" : "1px solid #e5e7eb", borderRadius: "14px", overflow: "hidden" }}>
                <button onClick={() => setOpenFaq(isOpen ? null : i)} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", background: "transparent", border: "none", padding: "18px", textAlign: "left", cursor: "pointer" }}>
                  <span style={{ fontSize: "17px", fontWeight: 800, color: darkMode ? "#fff" : "#111827" }}>{f.q}</span>
                  <span style={{ flexShrink: 0, width: "32px", height: "32px", borderRadius: "50%", background: "#2563eb", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", fontWeight: 700, lineHeight: 1 }}>{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <p style={{ margin: 0, padding: "0 18px 18px", color: darkMode ? "#cbd5e1" : "#667085", lineHeight: 1.7, fontSize: "15px" }}>{f.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

// --- SHOP PAGE ---
function ShopPage({ products, addToCart, searchQuery, darkMode }: { products: Product[]; addToCart: (id: number) => void; searchQuery: string; darkMode: boolean }) {
  const [cat, setCat] = useState("All");
  const filtered = products.filter((p) => (cat === "All" || p.category === cat) && (searchQuery === "" || p.name.toLowerCase().includes(searchQuery.toLowerCase())));
  return (
    <div className="shop-page" style={{ background: darkMode ? "#0f172a" : "#f8fafc" }}>
      <div className="shop-hero" style={{ background: darkMode ? "#0f172a" : "#fff" }}><h1>Shop Digital Products</h1><p>Instant download after payment. Secure checkout.</p></div>
      <div className="shop-content">
        <div className="category-filter">{categories.map((c) => (<button key={c} className={cat === c ? "active" : ""} onClick={() => setCat(c)}>{c}</button>))}</div>
        <div className="results-heading"><h2>{cat === "All" ? "All Products" : cat}</h2><span>{filtered.length} products</span></div>
        <div className="product-grid">
          {filtered.map((p) => (
            <div key={p.id} className="product-card" style={{ background: darkMode ? "#1e293b" : "#fff" }}>
              <Link to={`/product/${p.id}`}><div className="product-image"><img src={p.image} alt={p.name} /></div></Link>
              <div className="product-info"><span>{p.category.toUpperCase()}</span><h3><Link to={`/product/${p.id}`} style={{ textDecoration: "none" }}>{p.name}</Link></h3><p>{p.description.slice(0, 80)}...</p><div className="product-meta"><div><strong>₦{p.price.toLocaleString()}</strong><span className="rating">⭐ {p.rating} ({p.reviews})</span></div><button onClick={() => addToCart(p.id)} style={{ background: "#111827", color: "#fff", border: "none", padding: "10px 14px", borderRadius: "9px", fontWeight: 700 }}>Add</button></div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- PRODUCT PAGE ---
function ProductPage({ products, addToCart, darkMode }: { products: Product[]; addToCart: (id: number) => void; darkMode: boolean }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const p = products.find((x) => x.id === Number(id));
  if (!p) return <div style={{ padding: "60px 5%" }}>Product not found. <Link to="/shop">Back to Shop</Link></div>;
  return (
    <div style={{ padding: "40px 6%", background: darkMode ? "#0f172a" : "#f8fafc", minHeight: "100vh" }}>
      <button onClick={() => navigate(-1)} style={{ background: "transparent", border: "none", fontWeight: 700, marginBottom: "16px" }}>← Back</button>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }} className="product-layout">
        <div className="product-details-image"><img src={p.image} alt={p.name} /></div>
        <div style={{ background: darkMode ? "#1e293b" : "#fff", padding: "24px", borderRadius: "16px" }}>
          <span style={{ color: "#2563eb", fontWeight: 800, fontSize: "12px" }}>{p.category.toUpperCase()}</span>
          <h1 style={{ fontSize: "28px", margin: "10px 0" }}>{p.name}</h1>
          <p>⭐ {p.rating} ({p.reviews} reviews) • by {p.seller}</p>
          <p style={{ lineHeight: 1.7, color: darkMode ? "#cbd5e1" : "#667085" }}>{p.description}</p>
          <h2>₦{p.price.toLocaleString()} {p.oldPrice && <span style={{ textDecoration: "line-through", color: "#9ca3af", fontSize: "16px" }}>₦{p.oldPrice.toLocaleString()}</span>}</h2>
          <button onClick={() => { addToCart(p.id); navigate("/cart"); }} style={{ width: "100%", background: "#2563eb", color: "#fff", border: "none", padding: "14px", borderRadius: "10px", fontWeight: 800, marginTop: "16px" }}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

// --- CART PAGE ---
function CartPage({ cart, products, setCart, darkMode }: { cart: number[]; products: Product[]; setCart: (c: number[]) => void; darkMode: boolean }) {
  const items = cart.map((id) => products.find((p) => p.id === id)).filter(Boolean) as Product[];
  const total = items.reduce((s, p) => s + p.price, 0);
  if (items.length === 0) return <div style={{ padding: "80px 6%", textAlign: "center", background: darkMode ? "#0f172a" : "#f8fafc", minHeight: "70vh" }}><h1>Your cart is empty</h1><p>Browse products and add some.</p><Link to="/shop" style={{ background: "#2563eb", color: "#fff", padding: "12px 20px", borderRadius: "10px", display: "inline-block", marginTop: "16px", textDecoration: "none" }}>Browse Shop</Link></div>;
  return (
    <div style={{ padding: "40px 6%", background: darkMode ? "#0f172a" : "#f8fafc", minHeight: "100vh" }}>
      <h1>Your Cart ({items.length})</h1>
      <div style={{ display: "grid", gap: "14px", marginTop: "20px" }}>
        {items.map((p, i) => (
          <div key={i} style={{ display: "flex", gap: "14px", background: darkMode ? "#1e293b" : "#fff", padding: "14px", borderRadius: "14px", alignItems: "center" }}>
            <img src={p.image} alt={p.name} style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "10px" }} />
            <div style={{ flex: 1 }}><strong>{p.name}</strong><p style={{ margin: "4px 0", color: "#667085" }}>{p.seller}</p><strong>₦{p.price.toLocaleString()}</strong></div>
            <button onClick={() => setCart(cart.filter((_, idx) => idx !== i))} style={{ background: "transparent", border: "none", fontSize: "18px" }}>✕</button>
          </div>
        ))}
      </div>
      <div style={{ background: darkMode ? "#1e293b" : "#fff", padding: "20px", borderRadius: "14px", marginTop: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <strong>Total: ₦{total.toLocaleString()}</strong>
        <button style={{ background: "#2563eb", color: "#fff", border: "none", padding: "13px 20px", borderRadius: "10px", fontWeight: 800 }}>Checkout</button>
      </div>
    </div>
  );
}

// --- ACCOUNT / AUTH ---
function AccountPage({ user, setUser, darkMode, inputStyle, labelStyle, cardStyle }: any) {
  if (!user) return <div style={{ padding: "80px 6%", textAlign: "center" }}><h1>Please login</h1><Link to="/login">Login</Link></div>;
  return (
    <div style={{ padding: "40px 6%", background: darkMode ? "#0f172a" : "#f8fafc", minHeight: "100vh" }}>
      <h1>My Account</h1>
      <div style={{ ...cardStyle, marginTop: "20px", maxWidth: "600px" }}>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
        {user.storeName && <p><strong>Store:</strong> {user.storeName}</p>}
        <button onClick={() => setUser(null)} style={{ background: "#ef4444", color: "#fff", border: "none", padding: "12px 18px", borderRadius: "10px", fontWeight: 700, marginTop: "12px" }}>Sign Out</button>
      </div>
    </div>
  );
}

function AuthPage({ mode, setUser, darkMode, inputStyle, labelStyle, cardStyle }: any) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = { name: name || "CHILVO User", email, password, role: "buyer" };
    setUser(newUser);
    navigate("/account");
  };
  return (
    <div style={{ padding: "40px 6%", background: darkMode ? "#0f172a" : "#f8fafc", minHeight: "100vh", display: "flex", justifyContent: "center" }}>
      <form onSubmit={submit} style={{ ...cardStyle, width: "100%", maxWidth: "480px", height: "fit-content" }}>
        <h1 style={{ marginTop: 0 }}>{mode === "login" ? "Login" : "Create Account"}</h1>
        {mode === "signup" && (<><label style={labelStyle}>Full Name</label><input style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} required /></>)}
        <label style={labelStyle}>Email</label><input style={inputStyle} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label style={{ ...labelStyle, marginTop: "14px" }}>Password</label>
        <div style={{ position: "relative" }}><input style={{ ...inputStyle, paddingRight: "44px" }} type={showPass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required /><button type="button" className="password-eye-btn" onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: "6px", top: "50%", transform: "translateY(-50%)", background: "transparent", border: "none", fontSize: "16px" }}>{showPass ? "🙈" : "👁️"}</button></div>
        <button type="submit" style={{ width: "100%", background: "#2563eb", color: "#fff", border: "none", padding: "14px", borderRadius: "10px", fontWeight: 800, marginTop: "20px" }}>{mode === "login" ? "Login" : "Sign Up"}</button>
        <p style={{ textAlign: "center", marginTop: "14px" }}>{mode === "login" ? <>No account? <Link to="/signup">Sign Up</Link></> : <>Have account? <Link to="/login">Login</Link></>}</p>
      </form>
    </div>
  );
}

function BecomeSellerPage({ user, setUser, darkMode, inputStyle, labelStyle, cardStyle }: any) {
  const navigate = useNavigate();
  const [storeName, setStoreName] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) { setUser({ ...user, role: "seller", storeName, isApproved: false }); navigate("/merchant"); }
    else { navigate("/signup"); }
  };
  return (
    <div style={{ padding: "40px 6%", background: darkMode ? "#0f172a" : "#f8fafc", minHeight: "100vh", display: "flex", justifyContent: "center" }}>
      <form onSubmit={submit} style={{ ...cardStyle, width: "100%", maxWidth: "520px", height: "fit-content" }}>
        <h1 style={{ marginTop: 0 }}>Become a Seller</h1>
        <p>Sell your digital products on CHILVO. No approval needed to start.</p>
        <label style={labelStyle}>Store Name</label><input style={inputStyle} value={storeName} onChange={(e) => setStoreName(e.target.value)} placeholder="e.g. My Digital Store" required />
        <button type="submit" style={{ width: "100%", background: "#2563eb", color: "#fff", border: "none", padding: "14px", borderRadius: "10px", fontWeight: 800, marginTop: "20px" }}>Create My Store</button>
      </form>
    </div>
  );
}

function MerchantPage({ user, products, darkMode, cardStyle }: any) {
  if (!user) return <div style={{ padding: "80px 6%", textAlign: "center" }}><h1>Login to view Merchant Dashboard</h1><Link to="/login">Login</Link></div>;
  const myProducts = products.filter((p: Product) => p.sellerEmail === user.email || p.seller === user.storeName);
  return (
    <div style={{ padding: "40px 6%", background: darkMode ? "#0f172a" : "#f8fafc", minHeight: "100vh" }}>
      <h1>Merchant Dashboard</h1>
      <p>Welcome, {user.name} {user.storeName ? `• ${user.storeName}` : ""}</p>
      <div style={{ ...cardStyle, marginTop: "20px" }}>
        <h3 style={{ marginTop: 0 }}>Your Products ({myProducts.length})</h3>
        {myProducts.length === 0 ? <p>You have no products yet. Upload your first product.</p> : myProducts.map((p: Product) => <p key={p.id}>• {p.name} — ₦{p.price.toLocaleString()}</p>)}
      </div>
    </div>
  );
}

export default App;
