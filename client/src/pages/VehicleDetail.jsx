import { useState } from "react";
import { Shield, Check } from "lucide-react";
import { getVehicleEmoji, formatCurrency } from "../utils/helpers";

export default function VehicleDetail({ vehicle, user, users, onBook, setPage }) {
  const [unit, setUnit] = useState("hours");
  const [duration, setDuration] = useState(2);
  const [startTime, setStartTime] = useState("");
  const [errors, setErrors] = useState({});
  const [showConfirm, setShowConfirm] = useState(false);

  const totalCost = unit === "hours" ? vehicle.pricePerHour * duration : vehicle.pricePerDay * duration;
  const owner = users.find((u) => u.id === vehicle.ownerId);

  const handleBook = () => {
    const e = {};
    if (!startTime) e.startTime = "Select start date & time";
    if (duration < 1) e.duration = "Minimum 1";
    setErrors(e);
    if (Object.keys(e).length === 0) setShowConfirm(true);
  };

  const confirmBook = () => { onBook(vehicle.id, startTime, duration, unit); setShowConfirm(false); };

  return (
    <div className="page">
      <div className="back-link" onClick={() => setPage("renter-dashboard")}>← Back to Browse</div>

      <div className={`vd-hero ${vehicle.type === "car" ? "vd-hero-car" : ""}`}>
        <span style={{ fontSize: 80 }}>{getVehicleEmoji(vehicle.type)}</span>
        <div style={{ position: "absolute", top: 14, left: 14, display: "flex", gap: 6 }}>
          {vehicle.dusty && <span className="badge badge-orange">🧹 Dusty</span>}
          {vehicle.insurance && <span className="badge badge-blue">🛡️ Insured</span>}
        </div>
      </div>

      <div className="vd-grid">
        {/* Left - Vehicle Info */}
        <div>
          <div style={{ marginBottom: 16 }}>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: "var(--navy)" }}>{vehicle.brand} {vehicle.model}</h1>
            <p style={{ fontSize: 14, color: "var(--gray-500)", marginTop: 4 }}>
              {vehicle.year} · {vehicle.color} · <span className="mono" style={{ fontSize: 12 }}>{vehicle.regNo}</span>
            </p>
          </div>

          {vehicle.dusty && (
            <div className="dusty-flag" style={{ marginBottom: 14 }}>
              🧹 This vehicle hasn't been used recently — may need a quick clean before use.
            </div>
          )}

          <p style={{ fontSize: 14, color: "var(--gray-600)", lineHeight: 1.6, marginBottom: 16 }}>{vehicle.description}</p>

          <div className="vd-features-wrap">
            {vehicle.features.map((f) => (
              <div key={f} className="vd-feature">
                <Check size={12} style={{ color: "var(--green)" }} /> {f}
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20 }}>
            <div className="section-title" style={{ marginBottom: 12 }}>Vehicle Details</div>
            {[
              ["Type", vehicle.type === "car" ? "Car" : "Scooter/Bike"],
              ["Location", vehicle.location],
              ["Rating", `★ ${vehicle.rating} (${vehicle.totalRentals} rentals)`],
              ["Insurance", vehicle.insurance ? "✓ Covered" : "Not covered"],
              ["Availability", vehicle.available ? "✓ Available Now" : "Currently Rented"],
            ].map(([l, v]) => (
              <div key={l} className="info-row">
                <span className="info-label">{l}</span>
                <span className="info-val">{v}</span>
              </div>
            ))}
          </div>

          {owner && (
            <div className="card" style={{ marginTop: 20 }}>
              <div className="section-title" style={{ marginBottom: 12 }}>Vehicle Owner</div>
              <div className="flex items-center gap-3">
                <div className="avatar avatar-lg">{owner.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{owner.name}</div>
                  <div style={{ fontSize: 13, color: "var(--gray-500)", marginTop: 2 }}>
                    ★ {owner.rating} · {owner.verified ? "✓ Verified" : "Unverified"}
                  </div>
                </div>
                {owner.verified && <span className="badge badge-green">ID Verified</span>}
              </div>
              <div className="security-banner" style={{ marginTop: 12, marginBottom: 0 }}>
                <Shield size={13} /> Owner contact shared only after booking is confirmed.
              </div>
            </div>
          )}
        </div>

        {/* Right - Booking Panel */}
        <div>
          <div className="card card-lg" style={{ position: "sticky", top: 80 }}>
            <div style={{ marginBottom: 16 }}>
              <span style={{ fontSize: 26, fontWeight: 700, color: "var(--orange)" }}>{formatCurrency(vehicle.pricePerHour)}</span>
              <span style={{ fontSize: 14, color: "var(--gray-400)" }}>/hr</span>
              <span style={{ margin: "0 8px", color: "var(--gray-300)" }}>|</span>
              <span style={{ fontSize: 18, fontWeight: 600, color: "var(--gray-700)" }}>{formatCurrency(vehicle.pricePerDay)}</span>
              <span style={{ fontSize: 14, color: "var(--gray-400)" }}>/day</span>
            </div>

            {vehicle.available ? (
              <>
                <div className="form-group">
                  <label className="form-label">Start Date & Time</label>
                  <input className={`input ${errors.startTime ? "input-error" : ""}`} type="datetime-local"
                    value={startTime} min={new Date().toISOString().slice(0, 16)}
                    onChange={(e) => { setStartTime(e.target.value); setErrors((p) => ({ ...p, startTime: "" })); }} />
                  {errors.startTime && <div className="error-text">{errors.startTime}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label">Rental Duration</label>
                  <div style={{ display: "flex", gap: 8 }}>
                    <input className="input" type="number" min={1} max={unit === "hours" ? 12 : 7}
                      value={duration} onChange={(e) => setDuration(Number(e.target.value))} style={{ width: "40%" }} />
                    <select className="select" value={unit} onChange={(e) => setUnit(e.target.value)} style={{ width: "60%" }}>
                      <option value="hours">Hours (1–12)</option>
                      <option value="days">Days (1–7)</option>
                    </select>
                  </div>
                </div>

                <div className="booking-summary">
                  <div className="booking-summary-row">
                    <span>{formatCurrency(unit === "hours" ? vehicle.pricePerHour : vehicle.pricePerDay)} × {duration} {unit}</span>
                    <span>{formatCurrency(totalCost)}</span>
                  </div>
                  <div className="booking-summary-row"><span>Platform fee (0%)</span><span>₹0</span></div>
                  <div className="booking-total flex justify-between"><span>Total</span><span>{formatCurrency(totalCost)}</span></div>
                </div>

                <button className="btn btn-primary btn-full btn-lg" onClick={handleBook}>Request to Book</button>
                <p style={{ fontSize: 11, color: "var(--gray-400)", textAlign: "center", marginTop: 10 }}>
                  No payment now. Owner confirms first.
                </p>
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "24px 0" }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>🔴</div>
                <div style={{ fontWeight: 600, color: "var(--gray-700)" }}>Currently Unavailable</div>
                <div style={{ fontSize: 13, color: "var(--gray-500)", marginTop: 4 }}>This vehicle is already rented out.</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showConfirm && (
        <div className="confirm-overlay" onClick={() => setShowConfirm(false)}>
          <div className="confirm-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontWeight: 700, fontSize: 17, marginBottom: 8 }}>Confirm Booking Request</h3>
            <p style={{ fontSize: 13, color: "var(--gray-500)", marginBottom: 16 }}>
              You're requesting to rent <strong>{vehicle.brand} {vehicle.model}</strong> for {duration} {unit} starting {startTime.replace("T", " at ")}.
            </p>
            <div style={{ background: "var(--gray-50)", borderRadius: 10, padding: 12, marginBottom: 16 }}>
              <div className="flex justify-between" style={{ fontSize: 13 }}>
                <span style={{ color: "var(--gray-500)" }}>Total Amount</span>
                <span style={{ fontWeight: 700, color: "var(--orange)" }}>{formatCurrency(totalCost)}</span>
              </div>
              <div className="flex justify-between" style={{ fontSize: 12, color: "var(--gray-500)", marginTop: 4 }}>
                <span>Paid after owner confirms</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-outline btn-full" onClick={() => setShowConfirm(false)}>Cancel</button>
              <button className="btn btn-primary btn-full" onClick={confirmBook}>Confirm Request</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
