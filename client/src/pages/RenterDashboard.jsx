import { useState } from "react";
import VehicleCard from "../components/VehicleCard";
import { formatCurrency, getStatusColor } from "../utils/helpers";

export default function RenterDashboard({ user, vehicles, bookings, setPage, setSelectedVehicle }) {
  const [dashTab, setDashTab] = useState("browse");
  const [typeFilter, setTypeFilter] = useState("all");
  const [availFilter, setAvailFilter] = useState(true);
  const [search, setSearch] = useState("");

  const myBookings = bookings.filter((b) => b.renterId === user.id);
  const pendingCount = myBookings.filter((b) => b.status === "pending").length;

  const filtered = vehicles.filter((v) => {
    if (typeFilter !== "all" && v.type !== typeFilter) return false;
    if (availFilter && !v.available) return false;
    if (search && !`${v.brand} ${v.model} ${v.location}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const openVehicle = (v) => { setSelectedVehicle(v); setPage("vehicle-detail"); };

  return (
    <div className="page">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)" }}>Hello, {user.name.split(" ")[0]} 👋</h1>
        <p style={{ fontSize: 14, color: "var(--gray-500)", marginTop: 4 }}>Find nearby vehicles in Hiranandani Estate</p>
      </div>

      <div className="tab-bar">
        <button className={`tab ${dashTab === "browse" ? "active" : ""}`} onClick={() => setDashTab("browse")}>🔍 Browse Vehicles</button>
        <button className={`tab ${dashTab === "bookings" ? "active" : ""}`} onClick={() => setDashTab("bookings")}>
          📋 My Bookings{" "}
          {pendingCount > 0 && <span className="badge badge-orange" style={{ fontSize: 11 }}>{pendingCount}</span>}
        </button>
      </div>

      {dashTab === "browse" && (
        <>
          <div className="filter-bar">
            <input className="input" placeholder="🔍 Search vehicles..." value={search}
              onChange={(e) => setSearch(e.target.value)} style={{ maxWidth: 200, padding: "7px 13px" }} />
            <button className={`chip ${typeFilter === "all" ? "active" : ""}`} onClick={() => setTypeFilter("all")}>All</button>
            <button className={`chip ${typeFilter === "bike" ? "active" : ""}`} onClick={() => setTypeFilter("bike")}>🛵 Bikes</button>
            <button className={`chip ${typeFilter === "car" ? "active" : ""}`} onClick={() => setTypeFilter("car")}>🚗 Cars</button>
            <button className={`chip ${availFilter ? "active" : ""}`} onClick={() => setAvailFilter((p) => !p)}>✓ Available Only</button>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">🔍</div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>No vehicles found</div>
              <div style={{ fontSize: 13 }}>Try changing your filters</div>
            </div>
          ) : (
            <div className="vehicle-grid">
              {filtered.map((v) => <VehicleCard key={v.id} vehicle={v} onClick={openVehicle} />)}
            </div>
          )}
        </>
      )}

      {dashTab === "bookings" && (
        <>
          {myBookings.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">📋</div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>No bookings yet</div>
              <div style={{ fontSize: 13 }}>Browse vehicles and make your first booking!</div>
            </div>
          ) : (
            myBookings.map((b) => (
              <div key={b.id} className="booking-row">
                <div style={{ fontSize: 28 }}>
                  {b.vehicleName.toLowerCase().includes("dzire") || b.vehicleName.toLowerCase().includes("i20") ? "🚗" : "🛵"}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "var(--navy)" }}>{b.vehicleName}</div>
                  <div style={{ fontSize: 12, color: "var(--gray-500)", marginTop: 2 }}>
                    {b.startTime.replace("T", " at ")} · {b.duration} {b.unit}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--gray-600)", marginTop: 2 }}>
                    Total: <strong>{formatCurrency(b.totalCost)}</strong>
                  </div>
                </div>
                <span className={`badge ${getStatusColor(b.status)}`} style={{ textTransform: "capitalize" }}>{b.status}</span>
              </div>
            ))
          )}
        </>
      )}
    </div>
  );
}
