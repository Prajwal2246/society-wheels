export default function LandingPage({ setPage }) {
  return (
    <div className="page">
      <div className="hero">
        <div className="hero-badge">🏘️ Built for your Society</div>
        <h1 className="hero-title">
          Rent vehicles from your <span>neighbours</span>
        </h1>
        <p className="hero-sub">
          Find nearby bikes and cars within your society. List your dusty
          vehicle and earn. Safe, verified, and insured.
        </p>
        <div className="hero-btns">
          <button className="btn btn-primary btn-lg" onClick={() => setPage("auth")}>
            🚗 Rent a Vehicle
          </button>
          <button className="btn btn-outline btn-lg" onClick={() => setPage("auth")}>
            List My Vehicle →
          </button>
        </div>
      </div>

      <div className="features-grid">
        {[
          { icon: "🔐", title: "Verified Users", desc: "Every user is verified with phone number and ID. Safe community." },
          { icon: "🛡️", title: "Insurance Covered", desc: "All vehicles on our platform carry insurance for your peace of mind." },
          { icon: "📍", title: "Nearby First", desc: "See only vehicles within your society. No long-distance hassle." },
          { icon: "💸", title: "Earn While Idle", desc: "Your vehicle sitting dusty? List it and earn ₹200–₹800 per day." },
          { icon: "⭐", title: "Rating System", desc: "Owners and renters rate each other. Trust built over time." },
          { icon: "🔒", title: "Secure Payments", desc: "Transparent pricing. No hidden fees. Contact shared only after booking." },
        ].map((f, i) => (
          <div key={i} className="feature-card">
            <div className="feature-icon" style={{ fontSize: 20 }}>{f.icon}</div>
            <div className="feature-title">{f.title}</div>
            <div className="feature-desc">{f.desc}</div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 48, padding: "24px", background: "#fff", borderRadius: 16, border: "1px solid var(--gray-200)" }}>
        <div style={{ fontSize: 13, color: "var(--gray-500)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600 }}>
          Trusted by societies across Mumbai
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap" }}>
          {[["500+", "Vehicles Listed"], ["2.4K+", "Happy Renters"], ["₹12L+", "Owner Earnings"], ["4.8★", "Avg Rating"]].map(([v, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: "var(--navy)" }}>{v}</div>
              <div style={{ fontSize: 12, color: "var(--gray-500)", marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
