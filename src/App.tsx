import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";

import "./App.css";

import { auth, db } from "./firebase";
import { logoutUser, deleteAccount } from "./auth";
import {
  collection,
  doc,
  onSnapshot,
} from "firebase/firestore";
import type { Product } from "./types/product";
import ProductCard from "./components/ProductCard";

import Login from "./pages/Login";
import Register from "./pages/Register";
import MerchantApply from "./pages/MerchantApply";
import AdminMerchantApplications from "./pages/AdminMerchantApplications";
import AdminOrders from "./pages/AdminOrders";
import AdminWithdrawals from "./pages/AdminWithdrawals";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Account from "./pages/Account";
import About from "./pages/About";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import MerchantStore from "./pages/MerchantStore";

import MerchantDashboard from "./pages/MerchantDashboard";
import MerchantAddProduct from "./pages/MerchantAddProduct";
import MerchantProducts from "./pages/MerchantProduct";
import MerchantEditProduct from "./pages/MerchantEditProduct";
import MerchantOrders from "./pages/MerchantOrders";
import MerchantSales from "./pages/MerchantSales";
import MerchantEarnings from "./pages/MerchantEarnings";

import {
  CartProvider,
  useCart,
} from "./context/CartContext";

const ADMIN_UID = "QUBuXshWukX4FpUyPnMpjF3GGji2";
const ADMIN_EMAIL = "chilvodigital@gmail.com";

function Home({ isDark }: { isDark: boolean }) {
  const [featuredProducts, setFeaturedProducts] =
    useState<Product[]>([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "products"),
      (snapshot) => {
        const firestoreProducts =
          snapshot.docs.map((productDoc) => ({
            id: productDoc.id,
            ...productDoc.data(),
          })) as Product[];

        setFeaturedProducts(
          firestoreProducts.filter(
            (product) => product.featured,
          ),
        );
      },
      (error) => {
        console.error(
          "Unable to load featured products:",
          error
        );
      },
    );

    return () => unsubscribe();
  }, []);

  const textColor = isDark ? "#ffffff" : "#111111";
  const subText = isDark ? "#e2e8f0" : "#555555";

  const homeCategories = [
    { label: "Templates", to: "/shop?category=templates", desc: "Ready-to-use templates for work, content, and projects.", icon: "▦", gradient: "linear-gradient(135deg,#7c3aed,#4f46e5)", badge: "BESTSELLER" },
    { label: "AI Prompt Packs", to: "/shop?category=prompt-packs", desc: "Ready-to-use prompts for smarter, faster workflows.", icon: "✧", gradient: "linear-gradient(135deg,#f97316,#ea580c)", badge: "NEW" },
    { label: "Ebooks", to: "/shop?category=ebooks", desc: "Guides, ebooks and practical knowledge for growth.", icon: "◩", gradient: "linear-gradient(135deg,#059669,#065f46)", badge: "POPULAR" },
    { label: "Design", to: "/shop?category=design", desc: "Logo packs, flyers, UI kits and design assets.", icon: "⬢", gradient: "linear-gradient(135deg,#db2777,#9333ea)", badge: "TRENDING" },
    { label: "Music", to: "/shop?category=music", desc: "Beats, songs and sound packs.", icon: "♫", gradient: "linear-gradient(135deg,#0ea5e9,#0369a1)", badge: "FRESH" },
    { label: "All Products", to: "/shop", desc: "Browse everything in CHILVO in one place.", icon: "✦", gradient: "linear-gradient(135deg,#111111,#434343)", badge: "VIEW ALL" },
  ];

  return (
    <main style={{ width: "100%", boxSizing: "border-box", overflowX: "hidden", background: isDark ? "#0f172a" : "#ffffff", color: textColor }}>
      {/* NEW PREMIUM HERO */}
      <section className="hero" id="home" style={{ padding: "0", display: "flex", flexDirection: "column", gap: "0", width: "100%", boxSizing: "border-box" }}>
        <div style={{ background: "linear-gradient(135deg,#0f172a 0%,#1e1b4b 45%,#4c1d95 100%)", padding: "32px 16px 28px", color: "#fff" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", padding: "6px 12px", borderRadius: "999px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.5px" }}>
            <span>⭐</span> TRUSTED BY 1,000+ CREATORS • INSTANT ACCESS
          </div>

          <h1 style={{ fontSize: "34px", lineHeight: "1.1", margin: "16px 0 10px", color: "#fff", fontWeight: 900 }}>
            Digital products<br />
            built to move<br />
            <span style={{ background: "linear-gradient(90deg,#facc15,#f97316)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>you forward.</span>
          </h1>

          <p style={{ fontSize: "14px", lineHeight: "1.6", color: "rgba(255,255,255,0.85)", margin: "0 0 18px" }}>
            Premium templates, AI prompt packs, ebooks, design & music. Buy once. Download instantly. Use forever.
          </p>

          <div style={{ display: "flex", gap: "10px", marginBottom: "18px" }}>
            <Link to="/shop" style={{ flex: 1, textAlign: "center", background: "#fff", color: "#111", padding: "14px 12px", borderRadius: "12px", fontWeight: 800, fontSize: "14px", textDecoration: "none" }}>
              Explore Products →
            </Link>
            <Link to="/shop?category=templates" style={{ flex: 1, textAlign: "center", background: "rgba(255,255,255,0.15)", color: "#fff", border: "1px solid rgba(255,255,255,0.3)", padding: "14px 12px", borderRadius: "12px", fontWeight: 700, fontSize: "14px", textDecoration: "none" }}>
              Templates
            </Link>
          </div>

          <div style={{ display: "flex", gap: "8px" }}>
            <div style={{ flex: 1, background: "rgba(255,255,255,0.1)", borderRadius: "12px", padding: "10px", textAlign: "center" }}>
              <div style={{ fontSize: "18px", fontWeight: 900 }}>⚡ Instant</div>
              <div style={{ fontSize: "11px", opacity: 0.8 }}>Delivery</div>
            </div>
            <div style={{ flex: 1, background: "rgba(255,255,255,0.1)", borderRadius: "12px", padding: "10px", textAlign: "center" }}>
              <div style={{ fontSize: "18px", fontWeight: 900 }}>✓ Secure</div>
              <div style={{ fontSize: "11px", opacity: 0.8 }}>Checkout</div>
            </div>
            <div style={{ flex: 1, background: "rgba(255,255,255,0.1)", borderRadius: "12px", padding: "10px", textAlign: "center" }}>
              <div style={{ fontSize: "18px", fontWeight: 900 }}>∞ Lifetime</div>
              <div style={{ fontSize: "11px", opacity: 0.8 }}>Access</div>
            </div>
          </div>
        </div>

        <div style={{ padding: "16px", background: isDark ? "#0f172a" : "#fff" }}>
          <div style={{ background: isDark ? "#1e293b" : "#fef3c7", border: isDark ? "1px solid #334155" : "1px solid #fde68a", borderRadius: "16px", padding: "16px", display: "flex", gap: "12px", alignItems: "center" }}>
            <div style={{ fontSize: "32px" }}>🎁</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 900, fontSize: "15px", color: textColor }}>Premium Digital Collection</div>
              <div style={{ fontSize: "12px", color: subText, marginTop: "2px" }}>Curated resources. Instant delivery. No waiting.</div>
            </div>
            <Link to="/shop" style={{ background: "#111", color: "#fff", padding: "10px 14px", borderRadius: "999px", fontSize: "12px", fontWeight: 800, textDecoration: "none", whiteSpace: "nowrap" }}>View →</Link>
          </div>
        </div>
      </section>

      <section className="categories" id="categories" style={{ padding: "8px 16px 32px", width: "100%", boxSizing: "border-box" }}>
        <div className="section-heading" style={{ marginBottom: "18px" }}>
          <p className="eyebrow" style={{ margin: "0 0 6px" }}>EXPLORE</p>
          <h2 style={{ fontSize: "24px", margin: "0 0 6px", lineHeight: "1.2", color: textColor }}>Shop by category</h2>
          <p style={{ fontSize: "13px", color: subText, margin: 0, lineHeight: "1.5" }}>
            Find the digital resources you need without the clutter.
          </p>
        </div>

        <div className="category-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", width: "100%", boxSizing: "border-box" }}>
          {homeCategories.map((cat) => (
            <Link
              key={cat.label}
              className="category-card"
              to={cat.to}
              style={{ padding: "16px 14px", borderRadius: "18px", display: "block", boxSizing: "border-box", background: cat.gradient, color: "#ffffff", textDecoration: "none", boxShadow: "0 8px 18px rgba(0,0,0,0.14)" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span style={{ fontSize: "28px" }}>{cat.icon}</span>
                <span style={{ fontSize: "9px", fontWeight: 800, letterSpacing: "0.5px", background: "rgba(255,255,255,0.25)", padding: "4px 7px", borderRadius: "999px" }}>{cat.badge}</span>
              </div>
              <h3 style={{ fontSize: "16px", margin: "12px 0 6px", lineHeight: "1.3", color: "#ffffff" }}>{cat.label}</h3>
              <p style={{ fontSize: "12px", lineHeight: "1.5", margin: "0 0 12px", color: "rgba(255,255,255,0.9)" }}>
                {cat.desc}
              </p>
              <span style={{ fontSize: "12px", fontWeight: 800, background: "#ffffff", color: "#111111", padding: "7px 10px", borderRadius: "999px", display: "inline-block" }}>Shop Now →</span>
            </Link>
          ))}
        </div>

        <div className="product-grid" style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "20px" }}>
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

function CartButton() {
  const { itemCount } = useCart();
  return (
    <Link className="cart-btn" to="/cart" aria-label="Cart" style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", background: "#111111", color: "#ffffff", width: "42px", height: "42px", borderRadius: "10px", textDecoration: "none" }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" fill="#ffffff" stroke="none" />
        <circle cx="20" cy="21" r="1" fill="#ffffff" stroke="none" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
      <span style={{ position: "absolute", top: "-6px", right: "-6px", background: "#ef4444", color: "#ffffff", minWidth: "20px", height: "20px", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 700, padding: "0 5px", border: "2px solid #ffffff" }}>
        {itemCount}
      </span>
    </Link>
  );
}

function AppContent() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(auth.currentUser);
  const [merchantStatus, setMerchantStatus] =
    useState<string>("none");
  const [isAdmin, setIsAdmin] = useState(false);

  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem("chilvo-theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("chilvo-theme", isDark ? "dark" : "light");
    } catch {}
    document.body.style.background = isDark ? "#0f172a" : "#ffffff";
    document.body.style.color = isDark ? "#ffffff" : "#111111";
    document.body.classList.toggle("dark-mode", isDark);
  }, [isDark]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  useEffect(() => {
    let unsubUser: (() => void) | undefined;
    const unsubscribeAuth = onAuthStateChanged(
      auth,
      (currentUser) => {
        if (unsubUser) {
          unsubUser();
          unsubUser = undefined;
        }
        setUser(currentUser);
        setIsAdmin(
          currentUser?.uid === ADMIN_UID ||
          currentUser?.email === ADMIN_EMAIL,
        );
        if (!currentUser) {
          setMerchantStatus("none");
          setIsAdmin(false);
          return;
        }
        unsubUser = onSnapshot(
          doc(db, "users", currentUser.uid),
          (userSnapshot) => {
            if (userSnapshot.exists()) {
              const data = userSnapshot.data();
              if (
                data.merchantStatus === "approved" ||
                data.role === "merchant" ||
                data.isMerchant === true
              ) {
                setMerchantStatus("approved");
              } else if (
                data.merchantStatus === "pending" ||
                data.role === "pending"
              ) {
                setMerchantStatus("pending");
              } else {
                setMerchantStatus("none");
              }
            } else {
              setMerchantStatus("none");
            }
          },
          (error) => {
            console.error(
              "Unable to load merchant status:",
              error
            );
            setMerchantStatus("none");
          }
        );
      }
    );
    return () => {
      unsubscribeAuth();
      if (unsubUser) unsubUser();
    };
  }, []);

  async function handleLogout() {
    try {
      await logoutUser();
      setMobileMenuOpen(false);
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Unable to log out.");
    }
  }

  async function handleDeleteAccount() {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete your account? This cannot be undone.",
    );
    if (!confirmed) {
      return;
    }
    try {
      await deleteAccount();
      setMobileMenuOpen(false);
      alert("Your account has been deleted.");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert(
        "Unable to delete your account. You may need to sign in again before deleting your account.",
      );
    }
  }

  const bg = isDark ? "#0f172a" : "#ffffff";
  const text = isDark ? "#ffffff" : "#111111";
  const border = isDark ? "#1e293b" : "#eeeeee";
  const menuBg = isDark ? "#0f172a" : "#ffffff";

  const navLinkStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "22px 12px",
    fontSize: "28px",
    lineHeight: "1.4",
    color: text,
    fontWeight: 800,
    textDecoration: "none",
    borderBottom: isDark ? "1px solid #1e293b" : "1px solid #f0f0f0",
    width: "100%",
    minHeight: "76px",
    boxSizing: "border-box",
    background: "transparent",
  };

  return (
      <div className="app" style={{ width: "100%", overflowX: "hidden", paddingTop: "82px", background: bg, color: text, minHeight: "100vh" }}>
        <header className="navbar" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 10000, background: bg, display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", padding: "10px 12px", width: "100%", boxSizing: "border-box", borderBottom: `1px solid ${border}` }}>
          <Link
            className="logo"
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            style={{ flexShrink: 0, display: "flex", alignItems: "center" }}
          >
            <img
              src="/StrongMarket-Project/chilvo-logo-1.png"
              alt="CHILVO"
              style={{ height: "42px", width: "auto", display: "block" }}
            />
          </Link>

          <div className="nav-actions" style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
            <Link
              className="search-btn"
              to="/shop"
              aria-label="Search products"
              style={{ color: text }}
            >
              <span className="search-icon" aria-hidden="true">
                ⌕
              </span>
              <span className="search-label">Search</span>
            </Link>

            <CartButton />

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{ fontSize: "20px", padding: "6px 10px", background: "none", border: "none", cursor: "pointer", color: text }}
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </header>

        {mobileMenuOpen && (
          <nav
            id="chilvo-mobile-navigation"
            style={{ display: "flex", flexDirection: "column", background: menuBg, padding: "8px 16px 80px", borderBottom: `1px solid ${border}`, width: "100%", boxSizing: "border-box", position: "fixed", top: "82px", left: 0, right: 0, bottom: 0, height: "calc(100vh - 82px)", minHeight: "calc(100vh - 82px)", overflowY: "auto", zIndex: 9999 }}
          >
            <Link to="/" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
              <span>🏠</span> Home
            </Link>
            <Link to="/shop" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
              <span>🛍️</span> Shop
            </Link>
            <Link to="/shop" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
              <span>🗂️</span> Categories
            </Link>
            {merchantStatus !== "approved" && merchantStatus !== "pending" && (
              <Link to="/merchant/apply" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                <span>🏪</span> Become a Merchant
              </Link>
            )}
            {merchantStatus === "pending" && (
              <div style={{ ...navLinkStyle, color: "#60a5fa", cursor: "default" }}>
                <span>⏳</span> Merchant Application Pending...
              </div>
            )}
            {user ? (
              <>
                <Link to="/account" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                  <span>👤</span> My Account
                </Link>
                {merchantStatus === "approved" && (
                  <Link
                    to="/merchant/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    style={navLinkStyle}
                  >
                    <span>📊</span> Merchant Dashboard
                  </Link>
                )}
                {isAdmin && (
                  <>
                    <Link
                      to="/admin/merchant-applications"
                      onClick={() => setMobileMenuOpen(false)}
                      style={navLinkStyle}
                    >
                      <span>🛡️</span> Admin - Applications
                    </Link>
                    <Link
                      to="/admin/orders"
                      onClick={() => setMobileMenuOpen(false)}
                      style={navLinkStyle}
                    >
                      <span>💰</span> Admin - Orders
                    </Link>
                    <Link
                      to="/admin/withdrawals"
                      onClick={() => setMobileMenuOpen(false)}
                      style={navLinkStyle}
                    >
                      <span>🏦</span> Admin - Withdrawals
                    </Link>
                  </>
                )}
                <button type="button" onClick={() => {
                  setMobileMenuOpen(false);
                  void handleLogout();
                }} style={{ ...navLinkStyle, background: "none", border: "none", borderBottom: "1px solid #f0f0f0", textAlign: "left", cursor: "pointer" }}>
                  <span>🚪</span> Logout
                </button>
                <button type="button" onClick={() => {
                  setMobileMenuOpen(false);
                  void handleDeleteAccount();
                }} style={{ ...navLinkStyle, background: "none", border: "none", borderBottom: "none", textAlign: "left", cursor: "pointer", color: "#f87171" }}>
                  <span>🗑️</span> Delete Account
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                  <span>🔑</span> Login
                </Link>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                  <span>✍️</span> Register
                </Link>
              </>
            )}
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
              <span>ℹ️</span> About
            </Link>
            <Link to="/privacy-policy" onClick={() => setMobileMenuOpen(false)} style={{ ...navLinkStyle, borderBottom: "none" }}>
              <span>🔒</span> Privacy Policy
            </Link>
            <button
              type="button"
              onClick={() => setIsDark(!isDark)}
              style={{ ...navLinkStyle, background: isDark ? "#1e293b" : "#f1f5f9", border: "none", borderBottom: "none", textAlign: "left", cursor: "pointer", borderRadius: "12px", marginTop: "16px" }}
            >
              {isDark ? "☀️  Light Mode" : "🌙  Dark Mode"}
            </button>
          </nav>
        )}

        <Routes>
          <Route path="/" element={<Home isDark={isDark} />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:productId" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/account" element={<Account />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/merchant/:merchantId" element={<MerchantStore />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/merchant/apply" element={<MerchantApply />} />
          <Route path="/merchant/dashboard" element={<MerchantDashboard />} />
          <Route path="/merchant/products/new" element={<MerchantAddProduct />} />
          <Route path="/merchant/products" element={<MerchantProducts />} />
          <Route path="/merchant/products/:productId/edit" element={<MerchantEditProduct />} />
          <Route path="/merchant/orders" element={<MerchantOrders />} />
          <Route path="/merchant/sales" element={<MerchantSales />} />
          <Route path="/merchant/earnings" element={<MerchantEarnings />} />
          <Route path="/admin/merchant-applications" element={<AdminMerchantApplications />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/admin/withdrawals" element={<AdminWithdrawals />} />
        </Routes>

        <footer style={{ padding: "24px 16px", boxSizing: "border-box", background: bg, color: text }}>
          <div>
            <Link className="logo" to="/">
              <img
                src="/StrongMarket-Project/chilvo-logo-1.png"
                alt="CHILVO"
                style={{ height: "38px", width: "auto" }}
              />
            </Link>
            <p style={{ color: isDark ? "#e2e8f0" : "#555555" }}>
              Premium digital products. Simple.
              Accessible. Instant.
            </p>
          </div>
          <p style={{ color: isDark ? "#94a3b8" : "#666666" }}>
            © 2026 CHILVO. All rights reserved.
          </p>
        </footer>
      </div>
  );
}

function App() {
  return (
    <BrowserRouter basename="/StrongMarket-Project">
      <CartProvider>
        <AppContent />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
