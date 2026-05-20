import { MapPin } from "lucide-react";
import { getVehicleEmoji, formatCurrency } from "../utils/helpers";

export default function VehicleCard({ vehicle, onClick }) {
  const isAvail = vehicle.available;

  return (
    <div
      className={`v-card ${!isAvail ? "unavailable" : ""}`}
      onClick={() => isAvail && onClick(vehicle)}
    >
      <div className={`v-image ${vehicle.type === "car" ? "v-image-car" : ""}`}>
        {getVehicleEmoji(vehicle.type)}
        <div style={{ position: "absolute", top: 10, left: 10, display: "flex", flexDirection: "column", gap: 4 }}>
          {vehicle.dusty && <span className="badge badge-orange" style={{ fontSize: 11 }}>🧹 Dusty</span>}
          {!isAvail && <span className="badge badge-gray" style={{ fontSize: 11 }}>Unavailable</span>}
          {isAvail && !vehicle.dusty && <span className="badge badge-green" style={{ fontSize: 11 }}>✓ Clean</span>}
        </div>
        {vehicle.insurance && (
          <div style={{ position: "absolute", top: 10, right: 10 }}>
            <span className="badge badge-blue" style={{ fontSize: 11 }}>🛡️ Insured</span>
          </div>
        )}
      </div>

      <div className="v-body">
        <div className="v-name">{vehicle.brand} {vehicle.model}</div>
        <div className="v-sub">{vehicle.year} · {vehicle.color}</div>
        <div className="v-footer">
          <div>
            <span className="v-price">{formatCurrency(vehicle.pricePerHour)}</span>
            <span className="v-price-sub">/hr</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 12, color: "var(--gray-500)", display: "flex", alignItems: "center", gap: 3 }}>
              <MapPin size={11} /> {vehicle.location.split(",")[0]}
            </span>
            <span style={{ fontSize: 12, color: "var(--gray-600)", display: "flex", alignItems: "center", gap: 3 }}>
              ★ {vehicle.rating}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
