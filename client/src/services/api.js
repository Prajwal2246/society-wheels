/**
 * api.js — Client-side API service layer
 * ----------------------------------------
 * All communication with the Express backend goes through here.
 * Components never call fetch() directly — they use these functions.
 *
 * Auth: After login, userId is stored in localStorage.
 * Every protected request sends `x-user-id` header automatically.
 */

const BASE = "/api";

// ── Auth helpers ──────────────────────────────────────────────────
const getUserId = () => localStorage.getItem("sw_user_id");

const authHeaders = () => ({
  "Content-Type": "application/json",
  ...(getUserId() ? { "x-user-id": getUserId() } : {}),
});

const handleResponse = async (res) => {
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Something went wrong");
  return data;
};

// ── Auth ──────────────────────────────────────────────────────────

export const loginUser = async (email, password) => {
  const res = await fetch(`${BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await handleResponse(res);
  localStorage.setItem("sw_user_id", data.user.id);
  return data.user;
};

export const registerUser = async (userData) => {
  const res = await fetch(`${BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  const data = await handleResponse(res);
  localStorage.setItem("sw_user_id", data.user.id);
  return data.user;
};

export const logoutUser = () => {
  localStorage.removeItem("sw_user_id");
};

// ── Vehicles ──────────────────────────────────────────────────────

export const fetchVehicles = async () => {
  const res = await fetch(`${BASE}/vehicles`);
  const data = await handleResponse(res);
  return data.vehicles;
};

export const addVehicle = async (vehicleData) => {
  const res = await fetch(`${BASE}/vehicles`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(vehicleData),
  });
  const data = await handleResponse(res);
  return data.vehicle;
};

export const toggleVehicleAvailability = async (vehicleId) => {
  const res = await fetch(`${BASE}/vehicles/${vehicleId}/availability`, {
    method: "PATCH",
    headers: authHeaders(),
  });
  const data = await handleResponse(res);
  return data.vehicle;
};

// ── Bookings ──────────────────────────────────────────────────────

export const fetchBookings = async () => {
  const res = await fetch(`${BASE}/bookings`, {
    headers: authHeaders(),
  });
  const data = await handleResponse(res);
  return data.bookings;
};

export const createBooking = async ({ vehicleId, startTime, duration, unit }) => {
  const res = await fetch(`${BASE}/bookings`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ vehicleId, startTime, duration, unit }),
  });
  const data = await handleResponse(res);
  return data.booking;
};

export const updateBookingStatus = async (bookingId, status) => {
  const res = await fetch(`${BASE}/bookings/${bookingId}/status`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify({ status }),
  });
  const data = await handleResponse(res);
  return data.booking;
};
