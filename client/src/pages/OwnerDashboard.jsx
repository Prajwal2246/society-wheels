import { useState } from "react";
import { Plus, Check, X, Package, TrendingUp, Clock, AlertCircle, Star } from "lucide-react";
import { getVehicleEmoji, formatCurrency, getStatusColor } from "../utils/helpers";

export default function OwnerDashboard({ user, vehicles, bookings, users, setPage, updateBookingStatus, toggleAvailability }) {
  const [dashTab, setDashTab] = useState("vehicles");

  const myVehicles = vehicles.filter((v) => v.ownerId === user.id);
  const myBookings = bookings.filter((b) => b.ownerId === user.id);
  const pendingBookings = myBookings.filter((b) => b.status === "pending");
  const earnings = myBookings.filter((b) => b.status === "completed").reduce((sum, b) => sum + b.totalCost, 0);
  const activeRentals = myBookings.filter((b) => b.status === "confirmed").length;

  return (
    <div className="page">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)" }}>Owner Dashboard</h1>
          <p style={{ fontSize: 14, color: "var(--gray-500)", marginTop: 4 }}>Manage your vehicles & bookings</p>
        </div>
        <button className="btn btn-primary" onClick={() => setPage("add-vehicle")}><Plus size={15} /> List Vehicle</button>
      </div>

      <div className="stats-grid">
        {[
          { icon: <Package size={16} color="var(--orange)" />, val: myVehicles.length, label: "Vehicles Listed" },
          { icon: <TrendingUp size={16} color="var(--orange)" />, val: `₹${earnings.toLocaleString("en-IN")}`, label: "Total Earnings" },
          { icon: <Clock size={16} color="var(--orange)" />, val: activeRentals, label: "Active Rentals" },
          { icon: <AlertCircle size={16} color="var(--orange)" />, val: pendingBookings.length, label: "Pending Requests" },
          { icon: <Star size={16} color="var(--orange)" />, val: user.rating || "N/A", label: "Your Rating" },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-val">{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="tab-bar">
        <button className={`tab ${dashTab === "vehicles" ? "active" : ""}`} onClick={() => setDashTab("vehicles")}>🚗 My Vehicles</button>
        <button className={`tab ${dashTab === "requests" ? "active" : ""}`} onClick={() => setDashTab("requests")}>
          📬 Requests {pendingBookings.length > 0 && <span className="badge badge-orange" style={{ fontSize: 11 }}>{pendingBookings.length}</span>}
        </button>
        <button className={`tab ${dashTab === "history" ? "active" : ""}`} onClick={() => setDashTab("history")}>📊 History</button>
      </div>

      {dashTab === "vehicles" && (
        myVehicles.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">🚗</div>
            <div style={{ fontWeight: 600, marginBottom: 8 }}>No vehicles listed yet</div>
            <div style={{ fontSize: 13, marginBottom: 20 }}>Start earning by listing your bike or car</div>
            <button className="btn btn-primary" onClick={() => setPage("add-vehicle")}><Plus size={15} /> Add First Vehicle</button>
          </div>
        ) : (
          myVehicles.map((v) => (
            <div key={v.id} className="ov-row">
              <div style={{ fontSize: 32 }}>{getVehicleEmoji(v.type)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 15, color: "var(--navy)" }}>{v.brand} {v.model}</div>
                <div style={{ fontSize: 12, color: "var(--gray-500)", marginTop: 2 }}>{v.location} · {formatCurrency(v.pricePerHour)}/hr · ★ {v.rating || "New"}</div>
                <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                  {v.dusty && <span className="badge badge-orange" style={{ fontSize: 11 }}>🧹 Dusty</span>}
                  {v.insurance && <span className="badge badge-blue" style={{ fontSize: 11 }}>🛡️ Insured</span>}
                  <span className={`badge ${v.available ? "badge-green" : "badge-gray"}`} style={{ fontSize: 11 }}>{v.available ? "✓ Available" : "Unavailable"}</span>
                </div>
              </div>
              <button className={`btn btn-sm ${v.available ? "btn-secondary" : "btn-success"}`} onClick={() => toggleAvailability(v.id)}>
                {v.available ? "Mark Unavailable" : "Mark Available"}
              </button>
            </div>
          ))
        )
      )}

      {dashTab === "requests" && (
        <>
          {pendingBookings.length === 0 ? (
            <div className="empty"><div className="empty-icon">📬</div><div style={{ fontWeight: 600, marginBottom: 4 }}>No pending requests</div><div style={{ fontSize: 13 }}>New booking requests will appear here</div></div>
          ) : pendingBookings.map((b) => {
            const renter = users.find((u) => u.id === b.renterId);
            return (
              <div key={b.id} className="booking-row" style={{ flexWrap: "wrap", gap: 12 }}>
                <div className="avatar avatar-md">{b.renterAvatar || "?"}</div>
                <div style={{ flex: 1, minWidth: 180 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{b.renterName}</div>
                  <div style={{ fontSize: 12, color: "var(--gray-500)", marginTop: 2 }}>{b.vehicleName} · {b.duration} {b.unit}</div>
                  <div style={{ fontSize: 12, color: "var(--gray-600)", marginTop: 2 }}>Start: {b.startTime.replace("T", " at ")}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--orange)", marginTop: 4 }}>{formatCurrency(b.totalCost)}</div>
                  {renter?.verified && <span className="badge badge-green" style={{ fontSize: 11, marginTop: 6 }}>✓ Verified Renter</span>}
                </div>
                <div className="booking-actions">
                  <button className="btn btn-success btn-sm" onClick={() => updateBookingStatus(b.id, "confirmed")}><Check size={13} /> Accept</button>
                  <button className="btn btn-danger btn-sm" onClick={() => updateBookingStatus(b.id, "declined")}><X size={13} /> Decline</button>
                </div>
              </div>
            );
          })}
          {myBookings.filter((b) => b.status === "confirmed").map((b) => (
            <div key={b.id} className="booking-row">
              <div className="avatar avatar-md">{b.renterAvatar || "?"}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{b.renterName}</div>
                <div style={{ fontSize: 12, color: "var(--gray-500)", marginTop: 2 }}>{b.vehicleName} · {b.duration} {b.unit}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--orange)", marginTop: 4 }}>{formatCurrency(b.totalCost)}</div>
              </div>
              <span className="badge badge-green">✓ Confirmed</span>
            </div>
          ))}
        </>
      )}

      {dashTab === "history" && (
        myBookings.filter((b) => b.status === "completed" || b.status === "declined").length === 0 ? (
          <div className="empty"><div className="empty-icon">📊</div><div style={{ fontWeight: 600, marginBottom: 4 }}>No history yet</div><div style={{ fontSize: 13 }}>Completed and declined bookings will appear here</div></div>
        ) : (
          myBookings.filter((b) => b.status === "completed" || b.status === "declined").map((b) => (
            <div key={b.id} className="booking-row">
              <div className="avatar avatar-md">{b.renterAvatar || "?"}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{b.renterName}</div>
                <div style={{ fontSize: 12, color: "var(--gray-500)", marginTop: 2 }}>{b.vehicleName} · {b.createdAt}</div>
                <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>{formatCurrency(b.totalCost)}</div>
              </div>
              <span className={`badge ${getStatusColor(b.status)}`} style={{ textTransform: "capitalize" }}>{b.status}</span>
            </div>
          ))
        )
      )}
    </div>
  );
}
