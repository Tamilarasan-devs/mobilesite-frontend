import { useState, useEffect } from "react";

const phones = [
  // Samsung
  { id: 1, brand: "Samsung", model: "Galaxy S24 Ultra", price: "₹1,29,999", category: "flagship", img: "📱", badge: "New", color: "#1428A0" },
  { id: 2, brand: "Samsung", model: "Galaxy S24+", price: "₹99,999", category: "flagship", img: "📱", badge: "Hot", color: "#1428A0" },
  { id: 3, brand: "Samsung", model: "Galaxy A55 5G", price: "₹38,999", category: "mid-range", img: "📱", badge: "", color: "#1428A0" },
  { id: 4, brand: "Samsung", model: "Galaxy M55 5G", price: "₹27,999", category: "budget", img: "📱", badge: "", color: "#1428A0" },
  // Apple
  { id: 5, brand: "Apple", model: "iPhone 15 Pro Max", price: "₹1,59,900", category: "flagship", img: "📱", badge: "New", color: "#555" },
  { id: 6, brand: "Apple", model: "iPhone 15 Pro", price: "₹1,34,900", category: "flagship", img: "📱", badge: "", color: "#555" },
  { id: 7, brand: "Apple", model: "iPhone 15", price: "₹79,900", category: "flagship", img: "📱", badge: "Hot", color: "#555" },
  { id: 8, brand: "Apple", model: "iPhone 14", price: "₹69,900", category: "mid-range", img: "📱", badge: "", color: "#555" },
  // OnePlus
  { id: 9, brand: "OnePlus", model: "12 5G", price: "₹64,999", category: "flagship", img: "📱", badge: "New", color: "#F5010C" },
  { id: 10, brand: "OnePlus", model: "12R 5G", price: "₹39,999", category: "mid-range", img: "📱", badge: "", color: "#F5010C" },
  { id: 11, brand: "OnePlus", model: "Nord CE 4", price: "₹24,999", category: "budget", img: "📱", badge: "", color: "#F5010C" },
  // Xiaomi / Redmi
  { id: 12, brand: "Xiaomi", model: "14 Ultra", price: "₹99,999", category: "flagship", img: "📱", badge: "New", color: "#FF6900" },
  { id: 13, brand: "Redmi", model: "Note 13 Pro+ 5G", price: "₹31,999", category: "mid-range", img: "📱", badge: "Hot", color: "#FF6900" },
  { id: 14, brand: "Redmi", model: "13C 5G", price: "₹10,999", category: "budget", img: "📱", badge: "", color: "#FF6900" },
  // Realme
  { id: 15, brand: "Realme", model: "GT 6", price: "₹34,999", category: "mid-range", img: "📱", badge: "New", color: "#FFD700" },
  { id: 16, brand: "Realme", model: "Narzo 70 Pro 5G", price: "₹22,999", category: "budget", img: "📱", badge: "", color: "#FFD700" },
  // Vivo
  { id: 17, brand: "Vivo", model: "X100 Pro", price: "₹89,999", category: "flagship", img: "📱", badge: "New", color: "#415FFF" },
  { id: 18, brand: "Vivo", model: "V30 Pro 5G", price: "₹44,999", category: "mid-range", img: "📱", badge: "", color: "#415FFF" },
  { id: 19, brand: "Vivo", model: "Y200 5G", price: "₹23,999", category: "budget", img: "📱", badge: "", color: "#415FFF" },
  // Oppo
  { id: 20, brand: "Oppo", model: "Find X7 Pro", price: "₹89,999", category: "flagship", img: "📱", badge: "New", color: "#1D8348" },
  { id: 21, brand: "Oppo", model: "Reno 12 Pro 5G", price: "₹36,999", category: "mid-range", img: "📱", badge: "", color: "#1D8348" },
  { id: 22, brand: "Oppo", model: "A60", price: "₹14,999", category: "budget", img: "📱", badge: "", color: "#1D8348" },
  // Google Pixel
  { id: 23, brand: "Google", model: "Pixel 8 Pro", price: "₹1,06,999", category: "flagship", img: "📱", badge: "New", color: "#4285F4" },
  { id: 24, brand: "Google", model: "Pixel 8a", price: "₹52,999", category: "mid-range", img: "📱", badge: "", color: "#4285F4" },
  // Motorola
  { id: 25, brand: "Motorola", model: "Edge 50 Pro", price: "₹31,999", category: "mid-range", img: "📱", badge: "New", color: "#5C2D91" },
  { id: 26, brand: "Motorola", model: "G85 5G", price: "₹17,999", category: "budget", img: "📱", badge: "", color: "#5C2D91" },
  // iQOO
  { id: 27, brand: "iQOO", model: "12 5G", price: "₹52,999", category: "flagship", img: "📱", badge: "Hot", color: "#0F2744" },
  { id: 28, brand: "iQOO", model: "Z9 5G", price: "₹17,999", category: "budget", img: "📱", badge: "", color: "#0F2744" },
  // Nothing
  { id: 29, brand: "Nothing", model: "Phone 2a", price: "₹23,999", category: "mid-range", img: "📱", badge: "New", color: "#111" },
  { id: 30, brand: "Nothing", model: "Phone 2", price: "₹44,999", category: "mid-range", img: "📱", badge: "", color: "#111" },
];

const brands = ["All", "Samsung", "Apple", "OnePlus", "Xiaomi", "Redmi", "Realme", "Vivo", "Oppo", "Google", "Motorola", "iQOO", "Nothing"];
const categories = ["All", "flagship", "mid-range", "budget"];

const services = [
  { icon: "🔧", title: "Screen Repair", desc: "OEM quality screen replacement in 30 min", price: "From ₹999" },
  { icon: "🔋", title: "Battery Replacement", desc: "Genuine batteries with 6 month warranty", price: "From ₹699" },
  { icon: "💧", title: "Water Damage Fix", desc: "Advanced drying & component repair", price: "From ₹1,499" },
  { icon: "📸", title: "Camera Repair", desc: "Front & rear camera module replacement", price: "From ₹1,299" },
  { icon: "🔌", title: "Charging Port Fix", desc: "USB-C, Lightning, Micro-USB support", price: "From ₹599" },
  { icon: "🛡️", title: "Software Unlock", desc: "IMEI unlock, bootloader, firmware flash", price: "From ₹499" },
];

const testimonials = [
  { name: "Arjun Mehta", city: "Mumbai", text: "Got my iPhone screen replaced in 20 mins. Brilliant service!", stars: 5 },
  { name: "Priya Sharma", city: "Delhi", text: "Best deals on Samsung phones. Staff is very knowledgeable!", stars: 5 },
  { name: "Karthik Raj", city: "Chennai", text: "Traded in my old OnePlus and got amazing value. Highly recommend.", stars: 5 },
];

export default function MobileShopHomepage() {
  const [activeBrand, setActiveBrand] = useState("All");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [heroAnim, setHeroAnim] = useState(false);
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    setTimeout(() => setHeroAnim(true), 100);
  }, []);

  const filtered = phones.filter(p => {
    const brandMatch = activeBrand === "All" || p.brand === activeBrand;
    const catMatch = activeCategory === "All" || p.category === activeCategory;
    const searchMatch = searchQuery === "" || p.model.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return brandMatch && catMatch && searchMatch;
  });

  const addToCart = (id) => {
    setCartCount(c => c + 1);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const toggleWishlist = (id) => {
    setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);
  };

  return (
    <div style={{ fontFamily: "'Sora', 'DM Sans', sans-serif", background: "#0a0a0f", color: "#f0f0f5", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #7c3aed; border-radius: 3px; }
        .card-hover { transition: transform 0.3s cubic-bezier(.25,.8,.25,1), box-shadow 0.3s ease; }
        .card-hover:hover { transform: translateY(-8px); box-shadow: 0 20px 60px rgba(124,58,237,0.25); }
        .btn-pulse:active { transform: scale(0.96); }
        .glow { box-shadow: 0 0 30px rgba(124,58,237,0.4); }
        .badge-new { background: linear-gradient(135deg, #7c3aed, #a855f7); }
        .badge-hot { background: linear-gradient(135deg, #ef4444, #f97316); }
        .hero-title { font-size: clamp(2rem, 6vw, 4.5rem); font-weight: 800; line-height: 1.1; }
        .section-title { font-size: clamp(1.6rem, 4vw, 2.5rem); font-weight: 800; }
        .shimmer { background: linear-gradient(90deg, #1a1a2e 25%, #2a2a4e 50%, #1a1a2e 75%); background-size: 200% 100%; }
        .filter-btn { cursor: pointer; transition: all 0.2s; white-space: nowrap; }
        .filter-btn:hover { background: rgba(124,58,237,0.3); }
        .filter-active { background: linear-gradient(135deg, #7c3aed, #a855f7) !important; color: white !important; }
        .brand-logo-bg { width: 56px; height: 56px; border-radius: 16px; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 13px; }
        .star { color: #f59e0b; }
        .gradient-text { background: linear-gradient(135deg, #a855f7, #7c3aed, #3b82f6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .nav-glass { backdrop-filter: blur(20px); background: rgba(10,10,15,0.85); border-bottom: 1px solid rgba(124,58,237,0.2); }
        .hero-glow { position: absolute; width: 600px; height: 600px; background: radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%); border-radius: 50%; pointer-events: none; }
        .scroll-x { overflow-x: auto; scrollbar-width: none; }
        .scroll-x::-webkit-scrollbar { display: none; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes floatPhone { 0%, 100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-16px) rotate(-3deg); } }
        @keyframes pulse-ring { 0% { transform: scale(1); opacity: 0.8; } 100% { transform: scale(1.5); opacity: 0; } }
        .fade-up { animation: fadeUp 0.7s ease forwards; }
        .float-phone { animation: floatPhone 3s ease-in-out infinite; }
        .added-flash { animation: fadeUp 0.3s ease; color: #22c55e; }
      `}</style>

      {/* NAVBAR */}
      <nav className="nav-glass" style={{ position: "sticky", top: 0, zIndex: 100, padding: "0 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, #7c3aed, #a855f7)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>📱</div>
            <span style={{ fontWeight: 800, fontSize: 20, letterSpacing: "-0.5px" }}>
              <span className="gradient-text">TECH</span>
              <span style={{ color: "#f0f0f5" }}>BRUCE</span>
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ position: "relative", background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)", borderRadius: 12, padding: "8px 14px", display: "flex", alignItems: "center", gap: 8, width: 200 }}>
              <span style={{ opacity: 0.5, fontSize: 14 }}>🔍</span>
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search phones..."
                style={{ background: "none", border: "none", outline: "none", color: "#f0f0f5", fontSize: 13, width: "100%" }}
              />
            </div>
            <button className="btn-pulse" style={{ position: "relative", background: "rgba(124,58,237,0.2)", border: "1px solid rgba(124,58,237,0.4)", borderRadius: 12, padding: "10px 14px", cursor: "pointer", color: "#f0f0f5", fontSize: 18 }}>
              🛒
              {cartCount > 0 && (
                <span style={{ position: "absolute", top: -6, right: -6, background: "linear-gradient(135deg, #ef4444, #f97316)", color: "white", borderRadius: "50%", width: 20, height: 20, fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{cartCount}</span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: "relative", overflow: "hidden", padding: "60px 20px 80px", background: "linear-gradient(135deg, #0a0a0f 0%, #1a0a2e 50%, #0a0a0f 100%)" }}>
        <div className="hero-glow" style={{ top: -100, right: -100 }} />
        <div className="hero-glow" style={{ bottom: -200, left: -100 }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 40, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 280, opacity: heroAnim ? 1 : 0, transform: heroAnim ? "none" : "translateY(40px)", transition: "all 0.8s cubic-bezier(.25,.8,.25,1)" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.35)", borderRadius: 50, padding: "6px 16px", marginBottom: 24, fontSize: 13 }}>
              <span style={{ width: 8, height: 8, background: "#22c55e", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 8px #22c55e" }} />
              India's #1 Mobile Destination
            </div>
            <h1 className="hero-title" style={{ marginBottom: 20 }}>
              <span className="gradient-text">Next-Gen</span><br />
              Phones &<br />Expert Care
            </h1>
            <p style={{ color: "#9ca3af", fontSize: 17, lineHeight: 1.7, marginBottom: 36, maxWidth: 440 }}>
              Discover 500+ latest smartphones. Sales, repairs, trade-ins & accessories — all under one roof in Coimbatore.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button className="btn-pulse glow" style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", border: "none", borderRadius: 14, padding: "14px 32px", color: "white", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                Shop Now →
              </button>
              <button className="btn-pulse" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 14, padding: "14px 28px", color: "#f0f0f5", fontSize: 15, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                Book Repair
              </button>
            </div>
            <div style={{ display: "flex", gap: 32, marginTop: 40 }}>
              {[["500+", "Phones"], ["50K+", "Customers"], ["4.9★", "Rating"]].map(([num, label]) => (
                <div key={label}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#a855f7" }}>{num}</div>
                  <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: 1, minWidth: 220, display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div className="float-phone" style={{ position: "relative" }}>
              <div style={{ fontSize: 120, filter: "drop-shadow(0 0 40px rgba(168,85,247,0.6))" }}>📱</div>
              <div style={{ position: "absolute", top: -20, right: -30, background: "rgba(124,58,237,0.9)", borderRadius: 12, padding: "8px 14px", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>
                🔥 24hr Delivery
              </div>
              <div style={{ position: "absolute", bottom: 10, left: -40, background: "rgba(16,185,129,0.9)", borderRadius: 12, padding: "8px 14px", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>
                ✓ 1yr Warranty
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND STRIP */}
      <section style={{ background: "#0f0f1a", borderTop: "1px solid rgba(124,58,237,0.1)", borderBottom: "1px solid rgba(124,58,237,0.1)", padding: "20px 0" }}>
        <div className="scroll-x" style={{ display: "flex", gap: 24, padding: "0 24px", alignItems: "center" }}>
          {brands.slice(1).map(brand => (
            <div key={brand} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer", opacity: 0.7, transition: "opacity 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.opacity = 1}
              onMouseLeave={e => e.currentTarget.style.opacity = 0.7}
              onClick={() => setActiveBrand(brand)}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: "#a855f7" }}>
                {brand.slice(0, 2).toUpperCase()}
              </div>
              <span style={{ fontSize: 10, color: "#9ca3af", whiteSpace: "nowrap" }}>{brand}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PHONES SECTION */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 20px" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
          <div>
            <p style={{ color: "#a855f7", fontSize: 13, fontWeight: 600, marginBottom: 8, letterSpacing: 2, textTransform: "uppercase" }}>Our Collection</p>
            <h2 className="section-title">Latest <span className="gradient-text">Smartphones</span></h2>
          </div>
          <span style={{ color: "#6b7280", fontSize: 14 }}>{filtered.length} phones found</span>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
          <div className="scroll-x" style={{ display: "flex", gap: 8 }}>
            {brands.map(b => (
              <button key={b} className={`filter-btn ${activeBrand === b ? "filter-active" : ""}`}
                onClick={() => setActiveBrand(b)}
                style={{ padding: "8px 18px", borderRadius: 50, border: "1px solid rgba(124,58,237,0.3)", background: "rgba(124,58,237,0.08)", color: "#d1d5db", fontSize: 13, fontFamily: "inherit" }}>
                {b}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 36, flexWrap: "wrap" }}>
          {categories.map(c => (
            <button key={c} className={`filter-btn ${activeCategory === c ? "filter-active" : ""}`}
              onClick={() => setActiveCategory(c)}
              style={{ padding: "6px 16px", borderRadius: 50, border: "1px solid rgba(124,58,237,0.25)", background: "rgba(124,58,237,0.05)", color: "#9ca3af", fontSize: 12, textTransform: "capitalize", fontFamily: "inherit" }}>
              {c}
            </button>
          ))}
        </div>

        {/* Phone Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: 20 }}>
          {filtered.map((phone, i) => (
            <div key={phone.id} className="card-hover"
              style={{ background: "linear-gradient(135deg, #12121f, #1a1a2e)", border: "1px solid rgba(124,58,237,0.15)", borderRadius: 20, padding: 20, position: "relative", animation: `fadeUp 0.5s ease ${(i % 8) * 0.06}s forwards`, opacity: 0 }}>
              {phone.badge && (
                <span className={phone.badge === "New" ? "badge-new" : "badge-hot"}
                  style={{ position: "absolute", top: 14, left: 14, borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 700, color: "white" }}>
                  {phone.badge}
                </span>
              )}
              <button onClick={() => toggleWishlist(phone.id)}
                style={{ position: "absolute", top: 12, right: 12, background: "none", border: "none", cursor: "pointer", fontSize: 18, opacity: wishlist.includes(phone.id) ? 1 : 0.3, transition: "opacity 0.2s" }}>
                {wishlist.includes(phone.id) ? "❤️" : "🤍"}
              </button>

              <div style={{ textAlign: "center", padding: "20px 0 14px", fontSize: 60, filter: "drop-shadow(0 4px 16px rgba(124,58,237,0.3))" }}>
                {phone.img}
              </div>
              <div style={{ borderRadius: 8, background: `${phone.color}20`, border: `1px solid ${phone.color}40`, padding: "2px 10px", fontSize: 11, fontWeight: 700, color: phone.color, display: "inline-block", marginBottom: 8 }}>
                {phone.brand}
              </div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#e5e7eb", marginBottom: 4, lineHeight: 1.3 }}>{phone.model}</h3>
              <p style={{ fontSize: 18, fontWeight: 800, background: "linear-gradient(135deg, #a855f7, #7c3aed)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 14 }}>{phone.price}</p>

              <button onClick={() => addToCart(phone.id)} className="btn-pulse"
                style={{ width: "100%", background: addedId === phone.id ? "linear-gradient(135deg, #22c55e, #16a34a)" : "linear-gradient(135deg, #7c3aed, #a855f7)", border: "none", borderRadius: 10, padding: "10px 0", color: "white", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "all 0.3s" }}>
                {addedId === phone.id ? "✓ Added!" : "Add to Cart"}
              </button>
            </div>
          ))}
        </div>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#6b7280" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <p style={{ fontSize: 18 }}>No phones found. Try another filter.</p>
          </div>
        )}
      </section>

      {/* SERVICES */}
      <section style={{ background: "linear-gradient(135deg, #0f0f1a, #1a0a2e)", padding: "70px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ color: "#a855f7", fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>Expert Technicians</p>
            <h2 className="section-title">Repair <span className="gradient-text">Services</span></h2>
            <p style={{ color: "#9ca3af", marginTop: 12, fontSize: 15 }}>Professional repairs with genuine parts & warranty</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {services.map((s, i) => (
              <div key={i} className="card-hover"
                style={{ background: "rgba(124,58,237,0.05)", border: "1px solid rgba(124,58,237,0.2)", borderRadius: 20, padding: 28, display: "flex", gap: 18, alignItems: "flex-start" }}>
                <div style={{ fontSize: 32, background: "rgba(124,58,237,0.15)", borderRadius: 14, width: 56, height: 56, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {s.icon}
                </div>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 6, color: "#e5e7eb" }}>{s.title}</h3>
                  <p style={{ color: "#6b7280", fontSize: 13, lineHeight: 1.6, marginBottom: 10 }}>{s.desc}</p>
                  <span style={{ color: "#a855f7", fontWeight: 700, fontSize: 14 }}>{s.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "70px 20px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 className="section-title">Why Choose <span className="gradient-text">TECHBRUCE</span>?</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 }}>
          {[
            { icon: "🏆", title: "Authorized Dealer", desc: "Official partner of Samsung, Apple, OnePlus & more" },
            { icon: "🔄", title: "Trade-In Deals", desc: "Get the best value for your old device instantly" },
            { icon: "🚀", title: "Same Day Delivery", desc: "Fast delivery across Coimbatore city" },
            { icon: "💯", title: "100% Genuine", desc: "All phones are sealed & original with bill" },
          ].map((f, i) => (
            <div key={i} style={{ textAlign: "center", padding: 28, background: "linear-gradient(135deg, #12121f, #1a1a2e)", border: "1px solid rgba(124,58,237,0.15)", borderRadius: 20 }}>
              <div style={{ fontSize: 40, marginBottom: 14 }}>{f.icon}</div>
              <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 8, color: "#e5e7eb" }}>{f.title}</h3>
              <p style={{ color: "#6b7280", fontSize: 13, lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ background: "#0f0f1a", padding: "70px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ color: "#a855f7", fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>Happy Customers</p>
            <h2 className="section-title">What They <span className="gradient-text">Say</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {testimonials.map((t, i) => (
              <div key={i} className="card-hover"
                style={{ background: "linear-gradient(135deg, #12121f, #1a1a2e)", border: "1px solid rgba(124,58,237,0.15)", borderRadius: 20, padding: 28 }}>
                <div style={{ display: "flex", marginBottom: 12 }}>
                  {"★★★★★".split("").map((s, j) => <span key={j} className="star" style={{ fontSize: 16 }}>{s}</span>)}
                </div>
                <p style={{ color: "#d1d5db", fontSize: 14, lineHeight: 1.7, marginBottom: 20, fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #7c3aed, #a855f7)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16, color: "white" }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: 14, color: "#e5e7eb" }}>{t.name}</p>
                    <p style={{ fontSize: 12, color: "#6b7280" }}>{t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ margin: "0 20px 60px", maxWidth: 1160, marginLeft: "auto", marginRight: "auto" }}>
        <div style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7, #3b82f6)", borderRadius: 24, padding: "48px 40px", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 60%)" }} />
          <h2 style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)", fontWeight: 800, color: "white", marginBottom: 12, position: "relative" }}>
            Ready to Upgrade? 📱
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 16, marginBottom: 28, position: "relative" }}>
            Visit TechBruce today or call us for the best deals in Coimbatore!
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
            <button className="btn-pulse" style={{ background: "white", border: "none", borderRadius: 12, padding: "14px 32px", color: "#7c3aed", fontWeight: 800, fontSize: 15, cursor: "pointer", fontFamily: "inherit" }}>
              📞 Call Now
            </button>
            <button className="btn-pulse" style={{ background: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.4)", borderRadius: 12, padding: "14px 28px", color: "white", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit" }}>
              📍 Get Directions
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#070710", borderTop: "1px solid rgba(124,58,237,0.15)", padding: "40px 20px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 32, marginBottom: 40 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #7c3aed, #a855f7)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>📱</div>
                <span style={{ fontWeight: 800, fontSize: 18 }}><span className="gradient-text">TECH</span>BRUCE</span>
              </div>
              <p style={{ color: "#6b7280", fontSize: 13, lineHeight: 1.7 }}>Your trusted mobile partner since 2015. Coimbatore's largest smartphone retailer.</p>
            </div>
            {[
              { title: "Quick Links", links: ["Shop All Phones", "Repair Services", "Trade-In", "EMI Options", "Compare Phones"] },
              { title: "Brands", links: ["Samsung", "Apple", "OnePlus", "Xiaomi", "Vivo"] },
              { title: "Contact", links: ["📍 RS Puram, Coimbatore", "📞 +91 98765 43210", "✉ techbruceinnovation@gmail.com", "⏰ 9AM – 9PM Daily"] },
            ].map(col => (
              <div key={col.title}>
                <h4 style={{ fontWeight: 700, marginBottom: 14, color: "#e5e7eb", fontSize: 14 }}>{col.title}</h4>
                {col.links.map(l => (
                  <p key={l} style={{ color: "#6b7280", fontSize: 13, marginBottom: 8, cursor: "pointer", transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = "#a855f7"}
                    onMouseLeave={e => e.target.style.color = "#6b7280"}>{l}</p>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(124,58,237,0.1)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <p style={{ color: "#4b5563", fontSize: 13 }}>© 2026 TechBruce. All rights reserved.</p>
            <p style={{ color: "#4b5563", fontSize: 13 }}>Made with ❤️ in Coimbatore</p>
          </div>
        </div>
      </footer>
    </div>
  );
}