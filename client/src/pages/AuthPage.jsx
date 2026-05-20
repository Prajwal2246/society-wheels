import { useState } from "react";
import { Mail, Lock, User, Phone, Shield, Eye, EyeOff } from "lucide-react";

export default function AuthPage({ onLogin, onRegister }) {
  const [tab, setTab] = useState("login");
  const [role, setRole] = useState("renter");
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleLogin = () => {
    if (!form.email || !form.password) return setLoginError("Please fill all fields.");
    onLogin(form.email.trim(), form.password);
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "Enter 10-digit phone number";
    if (form.password.length < 6) e.password = "Minimum 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = () => {
    if (!validate()) return;
    onRegister({ ...form, role });
  };

  const fillDemo = (email, password) => {
    setForm((p) => ({ ...p, email, password }));
    setTab("login");
    setLoginError("");
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="tab-bar" style={{ marginBottom: 24 }}>
          <button className={`tab ${tab === "login" ? "active" : ""}`} onClick={() => setTab("login")}>Sign In</button>
          <button className={`tab ${tab === "register" ? "active" : ""}`} onClick={() => setTab("register")}>Create Account</button>
        </div>

        {tab === "login" ? (
          <>
            <h2 className="auth-title">Welcome back</h2>
            <p className="auth-sub">Sign in to your SocietyWheels account</p>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-wrap">
                <Mail size={15} className="input-icon" />
                <input className="input has-icon" type="email" placeholder="you@example.com" value={form.email}
                  onChange={(e) => { set("email", e.target.value); setLoginError(""); }} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrap">
                <Lock size={15} className="input-icon" />
                <input className="input has-icon" type={showPass ? "text" : "password"} placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => { set("password", e.target.value); setLoginError(""); }}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
                <span className="input-icon-right" onClick={() => setShowPass((p) => !p)}>
                  {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </span>
              </div>
            </div>

            {loginError && <div className="error-text" style={{ marginBottom: 12 }}>{loginError}</div>}
            <button className="btn btn-primary btn-full" onClick={handleLogin}>Sign In</button>

            <div className="demo-box" style={{ marginTop: 16 }}>
              <div className="demo-title">⚡ Quick Demo Access</div>
              <div className="demo-user" onClick={() => fillDemo("priya@test.com", "pass123")}>
                <span>priya@test.com</span><span className="demo-role">Renter — pass123</span>
              </div>
              <div className="demo-user" onClick={() => fillDemo("rajesh@test.com", "pass123")}>
                <span>rajesh@test.com</span><span className="demo-role">Owner — pass123</span>
              </div>
              <div className="demo-user" onClick={() => fillDemo("amit@test.com", "pass123")}>
                <span>amit@test.com</span><span className="demo-role">Owner — pass123</span>
              </div>
            </div>
          </>
        ) : (
          <>
            <h2 className="auth-title">Join SocietyWheels</h2>
            <p className="auth-sub">Choose your role to get started</p>

            <div className="role-selector">
              {[{ id: "renter", icon: "🧳", title: "Renter", desc: "Find & rent vehicles" },
                { id: "owner", icon: "🔑", title: "Owner", desc: "List & earn from yours" }].map((r) => (
                <div key={r.id} className={`role-card ${role === r.id ? "selected" : ""}`} onClick={() => setRole(r.id)}>
                  <div className="role-card-icon">{r.icon}</div>
                  <div className="role-card-title">{r.title}</div>
                  <div className="role-card-desc">{r.desc}</div>
                </div>
              ))}
            </div>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-wrap">
                <User size={15} className="input-icon" />
                <input className={`input has-icon ${errors.name ? "input-error" : ""}`} placeholder="Priya Sharma"
                  value={form.name} onChange={(e) => set("name", e.target.value)} />
              </div>
              {errors.name && <div className="error-text">{errors.name}</div>}
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-wrap">
                <Mail size={15} className="input-icon" />
                <input className={`input has-icon ${errors.email ? "input-error" : ""}`} type="email" placeholder="you@example.com"
                  value={form.email} onChange={(e) => set("email", e.target.value)} />
              </div>
              {errors.email && <div className="error-text">{errors.email}</div>}
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <div className="input-wrap">
                <Phone size={15} className="input-icon" />
                <input className={`input has-icon ${errors.phone ? "input-error" : ""}`} placeholder="9876543210"
                  value={form.phone} onChange={(e) => set("phone", e.target.value)} maxLength={10} />
              </div>
              {errors.phone && <div className="error-text">{errors.phone}</div>}
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrap">
                <Lock size={15} className="input-icon" />
                <input className={`input has-icon ${errors.password ? "input-error" : ""}`}
                  type={showPass ? "text" : "password"} placeholder="Min 6 characters"
                  value={form.password} onChange={(e) => set("password", e.target.value)} />
                <span className="input-icon-right" onClick={() => setShowPass((p) => !p)}>
                  {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </span>
              </div>
              {errors.password && <div className="error-text">{errors.password}</div>}
            </div>

            <div className="security-banner">
              <Shield size={15} /> Your data is encrypted and never shared without consent.
            </div>
            <button className="btn btn-primary btn-full" onClick={handleRegister}>Create Account</button>
          </>
        )}

        <div style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: "var(--gray-500)" }}>
          {tab === "login" ? (
            <>New here? <span style={{ color: "var(--orange)", cursor: "pointer", fontWeight: 500 }} onClick={() => setTab("register")}>Create account</span></>
          ) : (
            <>Already have an account? <span style={{ color: "var(--orange)", cursor: "pointer", fontWeight: 500 }} onClick={() => setTab("login")}>Sign in</span></>
          )}
        </div>
      </div>
    </div>
  );
}
