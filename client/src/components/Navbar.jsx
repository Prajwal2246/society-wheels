import { LogOut } from "lucide-react";

export default function Navbar({ user, onLogout, setPage }) {
  const handleLogoClick = () => {
    if (!user) return setPage("landing");
    setPage(user.role === "owner" ? "owner-dashboard" : "renter-dashboard");
  };

  return (
    <nav className="nav">
      <div className="nav-logo" onClick={handleLogoClick}>
        <div className="nav-logo-dot" />
        Society<span className="nav-logo-accent">Wheels</span>
      </div>

      {user ? (
        <div className="nav-right">
          <div className="nav-user">
            <div className="avatar avatar-sm">{user.avatar}</div>
            <span style={{ fontSize: 14 }}>{user.name.split(" ")[0]}</span>
            <span className="nav-badge">{user.role}</span>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onLogout} title="Logout">
            <LogOut size={15} />
          </button>
        </div>
      ) : (
        <button className="btn btn-primary btn-sm" onClick={() => setPage("auth")}>
          Get Started
        </button>
      )}
    </nav>
  );
}
