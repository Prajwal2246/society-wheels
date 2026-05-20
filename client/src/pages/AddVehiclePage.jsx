import { useState } from "react";
import { Plus, Shield, X } from "lucide-react";

export default function AddVehiclePage({ onAdd, setPage }) {
  const [form, setForm] = useState({
    type: "bike", brand: "", model: "", year: new Date().getFullYear(),
    color: "", pricePerHour: "", pricePerDay: "", location: "",
    description: "", regNo: "", insurance: true,
  });
  const [features, setFeatures] = useState([]);
  const [featInput, setFeatInput] = useState("");
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const addFeature = () => {
    if (featInput.trim() && !features.includes(featInput.trim())) {
      setFeatures((p) => [...p, featInput.trim()]);
      setFeatInput("");
    }
  };

  const validate = () => {
    const e = {};
    if (!form.brand.trim()) e.brand = "Required";
    if (!form.model.trim()) e.model = "Required";
    if (!form.pricePerHour || form.pricePerHour < 1) e.pricePerHour = "Enter valid hourly price";
    if (!form.pricePerDay || form.pricePerDay < 1) e.pricePerDay = "Enter valid daily price";
    if (!form.location.trim()) e.location = "Required";
    if (!form.regNo.trim()) e.regNo = "Registration number required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onAdd({ ...form, pricePerHour: Number(form.pricePerHour), pricePerDay: Number(form.pricePerDay), year: Number(form.year), features, dusty: false });
  };

  return (
    <div className="page" style={{ maxWidth: 640 }}>
      <div className="back-link" onClick={() => setPage("owner-dashboard")}>← Back to Dashboard</div>
      <div className="card card-lg">
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>List Your Vehicle</h2>
        <p style={{ fontSize: 14, color: "var(--gray-500)", marginBottom: 24 }}>Fill in the details. Your vehicle will be visible to renters in your society.</p>

        <div className="section-title" style={{ marginBottom: 12 }}>Vehicle Type</div>
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          {[{ val: "bike", emoji: "🛵", label: "Bike / Scooter" }, { val: "car", emoji: "🚗", label: "Car" }].map((t) => (
            <button key={t.val} className={`btn ${form.type === t.val ? "btn-primary" : "btn-outline"}`}
              style={{ flex: 1, justifyContent: "center" }} onClick={() => set("type", t.val)}>
              {t.emoji} {t.label}
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
          <div className="form-group">
            <label className="form-label">Brand *</label>
            <input className={`input ${errors.brand ? "input-error" : ""}`} placeholder="Honda, Maruti..."
              value={form.brand} onChange={(e) => set("brand", e.target.value)} />
            {errors.brand && <div className="error-text">{errors.brand}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Model *</label>
            <input className={`input ${errors.model ? "input-error" : ""}`} placeholder="Activa 6G, Swift..."
              value={form.model} onChange={(e) => set("model", e.target.value)} />
            {errors.model && <div className="error-text">{errors.model}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Year</label>
            <input className="input" type="number" min={2010} max={2026} value={form.year} onChange={(e) => set("year", e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Color</label>
            <input className="input" placeholder="Pearl White, Matte Blue..." value={form.color} onChange={(e) => set("color", e.target.value)} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Registration Number *</label>
          <input className={`input mono ${errors.regNo ? "input-error" : ""}`} placeholder="MH02-AB-1234"
            value={form.regNo} onChange={(e) => set("regNo", e.target.value.toUpperCase())} />
          {errors.regNo && <div className="error-text">{errors.regNo}</div>}
          <div className="help-text">Required for verification. Shown to renters after booking confirmed.</div>
        </div>

        <div className="section-title" style={{ marginTop: 8, marginBottom: 12 }}>Pricing</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
          <div className="form-group">
            <label className="form-label">Price per Hour (₹) *</label>
            <input className={`input ${errors.pricePerHour ? "input-error" : ""}`} type="number" min={1} placeholder="40"
              value={form.pricePerHour} onChange={(e) => set("pricePerHour", e.target.value)} />
            {errors.pricePerHour && <div className="error-text">{errors.pricePerHour}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Price per Day (₹) *</label>
            <input className={`input ${errors.pricePerDay ? "input-error" : ""}`} type="number" min={1} placeholder="280"
              value={form.pricePerDay} onChange={(e) => set("pricePerDay", e.target.value)} />
            {errors.pricePerDay && <div className="error-text">{errors.pricePerDay}</div>}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Location in Society *</label>
          <input className={`input ${errors.location ? "input-error" : ""}`} placeholder="Block A, Parking Lot 2, Slot 15"
            value={form.location} onChange={(e) => set("location", e.target.value)} />
          {errors.location && <div className="error-text">{errors.location}</div>}
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea className="textarea" placeholder="Describe your vehicle — condition, any special notes, what's included..."
            value={form.description} onChange={(e) => set("description", e.target.value)} />
        </div>

        <div className="form-group">
          <label className="form-label">Features & Inclusions</label>
          <div style={{ display: "flex", gap: 8 }}>
            <input className="input" placeholder="Helmet, AC, GPS..." value={featInput}
              onChange={(e) => setFeatInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addFeature()} />
            <button className="btn btn-secondary" onClick={addFeature}>Add</button>
          </div>
          {features.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
              {features.map((f) => (
                <span key={f} className="badge badge-orange">
                  {f} <X size={10} style={{ cursor: "pointer" }} onClick={() => setFeatures((p) => p.filter((x) => x !== f))} />
                </span>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 0", borderTop: "1px solid var(--gray-100)", marginBottom: 20 }}>
          <input type="checkbox" checked={form.insurance} onChange={(e) => set("insurance", e.target.checked)} id="ins" style={{ width: 16, height: 16 }} />
          <label htmlFor="ins" style={{ fontSize: 14, color: "var(--gray-700)", cursor: "pointer" }}>This vehicle has valid insurance coverage</label>
        </div>

        <div className="security-banner" style={{ marginBottom: 20 }}>
          <Shield size={14} /> Your vehicle will be visible only to verified members of your society.
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-outline" style={{ flex: 1, justifyContent: "center" }} onClick={() => setPage("owner-dashboard")}>Cancel</button>
          <button className="btn btn-primary" style={{ flex: 2, justifyContent: "center" }} onClick={handleSubmit}><Plus size={15} /> List Vehicle</button>
        </div>
      </div>
    </div>
  );
}
