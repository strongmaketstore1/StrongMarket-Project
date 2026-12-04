import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { addDoc, collection, doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

const CLOUD = "hvssq06f";
const PRESET = "chilvo_unsigned";

async function uploadToCloudinary(file: File, type: "image" | "raw") {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("upload_preset", PRESET);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/${type}/upload`, { method: "POST", body: fd });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || "Upload failed");
  return data as { secure_url: string; public_id: string };
}

export default function MerchantAddProduct() {
  const [userId, setUserId] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [merchantName, setMerchantName] = useState("");
  const [storeNameInput, setStoreNameInput] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("templates");
  const [license, setLicense] = useState("personal");
  const [price, setPrice] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [productFile, setProductFile] = useState<File | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const un = onAuthStateChanged(auth, async (u) => {
      if (u) {
        setUserId(u.uid);
        setUserEmail(u.email || "");
        let best = u.displayName || "";
        try {
          const s = await getDoc(doc(db, "users", u.uid));
          if (s.exists()) {
            const d: any = s.data();
            best = d.storeName || d.shopName || d.businessName || d.displayName || d.name || best;
          }
        } catch {}
        if (!best && u.email) best = u.email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, c => c.toUpperCase());
        setMerchantName(best || "CHILVO Seller");
        // Pre-fill the box so merchant can just leave it or fix it
        if (best) setStoreNameInput(best);
      }
    });
    return () => un();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!userId) { setMsg("Please log in as merchant."); return; }
    if (!name.trim() || !price || !imageFile || !productFile) { setMsg("Fill name, price, cover image and product file."); return; }
    setBusy(true); setMsg("Uploading...");
    try {
      const img = await uploadToCloudinary(imageFile, "image");
      const fileUp = await uploadToCloudinary(productFile, "raw");
      const finalSellerName = storeNameInput.trim() || merchantName || "CHILVO Seller";
      await addDoc(collection(db, "products"), {
        name: name.trim(),
        category,
        license: category === "music" ? license : "",
        price: Number(price),
        currency: "USD",
        shortDescription: shortDescription.trim(),
        description: description.trim(),
        image: img.secure_url,
        fileName: productFile.name,
        fileUrl: fileUp.secure_url,
        cloudinaryFileRef: fileUp.public_id,
        merchantId: userId,
        merchantEmail: userEmail,
        sellerName: finalSellerName,
        storeName: finalSellerName,
        merchantName: finalSellerName,
        status: "pending",
        rejectReason: "",
        createdAt: new Date().toISOString(),
      });
      setMsg("✅ Sent for review! Admin will approve it.");
      setName(""); setPrice(""); setShortDescription(""); setDescription("");
      setImageFile(null); setProductFile(null);
      setCategory("templates"); setLicense("personal");
      // Keep the store name so merchant doesn't retype it next time
    } catch (err: any) { setMsg(err.message || "Failed to add product."); }
    finally { setBusy(false); }
  }

  const input: React.CSSProperties = { width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #e5e7eb", boxSizing: "border-box", marginTop: "6px" };

  return (
    <main style={{ padding: "20px", maxWidth: "700px", margin: "0 auto", fontFamily: "Inter, Arial" }}>
      <h1>Add Product</h1>
      <p style={{ color: "#666" }}>Upload your product. Admin will review it before it goes live.</p>
      {msg && <p style={{ background: "#eef2ff", padding: "12px", borderRadius: "10px" }}>{msg}</p>}
      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <label><strong>Your Store / Seller Name</strong><input style={input} value={storeNameInput} onChange={(e) => setStoreNameInput(e.target.value)} placeholder="e.g. Bethel Org" /></label>
        <label><strong>Product Name</strong><input style={input} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Professional CV Template" /></label>
        <label><strong>Category</strong>
          <select style={input} value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="templates">Templates</option>
            <option value="prompt-packs">AI Prompt Packs</option>
            <option value="ebooks">Ebooks</option>
            <option value="design">Design</option>
            <option value="music">Music</option>
            <option value="guides">Guides</option>
          </select>
        </label>
        {category === "music" && (
          <label><strong>License - For Music Only</strong>
            <select style={input} value={license} onChange={(e) => setLicense(e.target.value)}>
              <option value="personal">Personal - Listen only</option>
              <option value="commercial">Commercial - Use in your song / content</option>
            </select>
            <span style={{ fontSize: "12px", color: "#666" }}>This tells buyers what they are allowed to do with your beat/song.</span>
          </label>
        )}
        <label><strong>Price (USD)</strong><input style={input} type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="9.99" /></label>
        <label><strong>Short Description</strong><input style={input} value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} placeholder="One line for shop listing" /></label>
        <label><strong>Full Description</strong><textarea style={{ ...input, minHeight: "90px" }} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What will buyer get?" /></label>
        <label><strong>Cover Image (JPG/PNG)</strong><input style={input} type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} /></label>
        <label><strong>Product File (PDF / DOC / ZIP / MP3 / WAV)</strong><input style={input} type="file" onChange={(e) => setProductFile(e.target.files?.[0] || null)} /></label>
        <button disabled={busy} style={{ background: "#111827", color: "#fff", padding: "14px", borderRadius: "10px", border: "none", fontWeight: 700, cursor: "pointer" }}>{busy ? "Uploading..." : "Submit for Review"}</button>
      </form>
    </main>
  );
}
