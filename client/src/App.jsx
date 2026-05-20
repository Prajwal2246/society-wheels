import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Notification from "./components/Notification";
import LandingPage from "./pages/LandingPage";
import AuthPage from "./pages/AuthPage";
import RenterDashboard from "./pages/RenterDashboard";
import VehicleDetail from "./pages/VehicleDetail";
import OwnerDashboard from "./pages/OwnerDashboard";
import AddVehiclePage from "./pages/AddVehiclePage";
import * as api from "./services/api";

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState("landing");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [notif, setNotif] = useState(null);
  const [loading, setLoading] = useState(false);

  const showNotif = (msg, type = "success") => {
    setNotif({ msg, type });
    setTimeout(() => setNotif(null), 3500);
  };

  // Load vehicles on mount (public data)
  useEffect(() => {
    api.fetchVehicles().then(setVehicles).catch(console.error);
  }, []);

  // Load bookings whenever user changes
  useEffect(() => {
    if (!currentUser) return;
    api.fetchBookings().then(setBookings).catch(console.error);
  }, [currentUser]);

  const login = async (email, password) => {
    try {
      setLoading(true);
      const user = await api.loginUser(email, password);
      setCurrentUser(user);
      setPage(user.role === "owner" ? "owner-dashboard" : "renter-dashboard");
      showNotif(`Welcome back, ${user.name.split(" ")[0]}!`);
    } catch (err) {
      showNotif(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      const user = await api.registerUser(userData);
      setCurrentUser(user);
      setPage(user.role === "owner" ? "owner-dashboard" : "renter-dashboard");
      showNotif(`Account created! Welcome, ${user.name.split(" ")[0]}!`);
    } catch (err) {
      showNotif(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    api.logoutUser();
    setCurrentUser(null);
    setBookings([]);
    setPage("landing");
    showNotif("Signed out successfully.");
  };

  const handleAddVehicle = async (vehicleData) => {
    try {
      const vehicle = await api.addVehicle(vehicleData);
      setVehicles((p) => [...p, vehicle]);
      setPage("owner-dashboard");
      showNotif("Vehicle listed successfully! 🎉");
    } catch (err) {
      showNotif(err.message, "error");
    }
  };

  const handleCreateBooking = async (vehicleId, startTime, duration, unit) => {
    try {
      const booking = await api.createBooking({ vehicleId, startTime, duration, unit });
      setBookings((p) => [...p, booking]);
      showNotif("Booking request sent! Owner will confirm shortly.");
      setPage("renter-dashboard");
    } catch (err) {
      showNotif(err.message, "error");
    }
  };

  const handleUpdateBookingStatus = async (bookingId, status) => {
    try {
      const updated = await api.updateBookingStatus(bookingId, status);
      setBookings((p) => p.map((b) => (b.id === bookingId ? updated : b)));
      showNotif(status === "confirmed" ? "Booking confirmed! Renter notified." : "Booking declined.");
    } catch (err) {
      showNotif(err.message, "error");
    }
  };

  const handleToggleAvailability = async (vehicleId) => {
    try {
      const updated = await api.toggleVehicleAvailability(vehicleId);
      setVehicles((p) => p.map((v) => (v.id === vehicleId ? updated : v)));
      showNotif("Availability updated.");
    } catch (err) {
      showNotif(err.message, "error");
    }
  };

  const renderPage = () => {
    if (page === "landing") return <LandingPage setPage={setPage} />;
    if (page === "auth") return <AuthPage onLogin={login} onRegister={register} />;
    if (!currentUser) { setPage("landing"); return null; }
    if (page === "renter-dashboard")
      return <RenterDashboard user={currentUser} vehicles={vehicles} bookings={bookings} setPage={setPage} setSelectedVehicle={setSelectedVehicle} />;
    if (page === "vehicle-detail" && selectedVehicle)
      return <VehicleDetail vehicle={selectedVehicle} user={currentUser} users={users} onBook={handleCreateBooking} setPage={setPage} />;
    if (page === "owner-dashboard")
      return <OwnerDashboard user={currentUser} vehicles={vehicles} bookings={bookings} users={users} setPage={setPage} setSelectedVehicle={setSelectedVehicle} updateBookingStatus={handleUpdateBookingStatus} toggleAvailability={handleToggleAvailability} />;
    if (page === "add-vehicle")
      return <AddVehiclePage onAdd={handleAddVehicle} setPage={setPage} />;
    return <LandingPage setPage={setPage} />;
  };

  return (
    <>
      <Navbar user={currentUser} onLogout={logout} setPage={setPage} />
      <div>{renderPage()}</div>
      <Notification notif={notif} />
    </>
  );
}
