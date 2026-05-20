// ── Pure utility helpers ──────────────────────────────────────────
// No React imports — these are plain JS functions used across components.

export const getVehicleEmoji = (type) => (type === "car" ? "🚗" : "🛵");

export const formatCurrency = (n) => `₹${n.toLocaleString("en-IN")}`;

export const getStatusColor = (status) => {
  if (status === "confirmed") return "badge-green";
  if (status === "pending")   return "badge-orange";
  if (status === "declined")  return "badge-red";
  if (status === "completed") return "badge-blue";
  return "badge-gray";
};
