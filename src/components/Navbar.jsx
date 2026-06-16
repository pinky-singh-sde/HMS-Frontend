import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  HeartPulse,
  LayoutDashboard,
  Stethoscope,
  UserRound,
  LogOut,
  LogIn,
  UserPlus,
} from "lucide-react";

function Navbar() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav style={navStyle}>

      {/* ================= LOGO ================= */}
      <Link
        to="/"
        style={logoWrapper}
      >
        <div style={logoIcon}>
          <HeartPulse size={24} />
        </div>

        <div>
          <h2 style={logoText}>
            HMS
          </h2>

          <p style={logoSubText}>
            Hospital Management
          </p>
        </div>
      </Link>

      {/* ================= NAV LINKS ================= */}
      <ul style={navLinksStyle}>

        <li>
          <Link to="/" style={linkStyle}>
            Home
          </Link>
        </li>

        <li>
          <Link to="/about" style={linkStyle}>
            About
          </Link>
        </li>

        {/* ================= ROLE BASED ================= */}

        {user?.role === "ADMIN" && (
          <li>
            <Link
              to="/admin"
              style={dashboardBtn}
            >
              <LayoutDashboard size={18} />
              Admin Dashboard
            </Link>
          </li>
        )}

        {user?.role === "DOCTOR" && (
          <li>
            <Link
              to="/doctor"
              style={dashboardBtn}
            >
              <Stethoscope size={18} />
              Doctor Panel
            </Link>
          </li>
        )}

        {user?.role === "PATIENT" && (
          <li>
            <Link
              to="/patient"
              style={dashboardBtn}
            >
              <UserRound size={18} />
              My Dashboard
            </Link>
          </li>
        )}

        {/* ================= AUTH ================= */}

        {!user ? (
          <>
            <li>
              <Link
                to="/login"
                style={loginBtn}
              >
                <LogIn size={18} />
                Login
              </Link>
            </li>

            <li>
              <Link
                to="/register"
                style={registerBtn}
              >
                <UserPlus size={18} />
                Register
              </Link>
            </li>
          </>
        ) : (
          <>
            <li style={welcomeStyle}>
              Hi, {user.name}
            </li>

            <li>
              <button
                onClick={handleLogout}
                style={logoutBtn}
              >
                <LogOut size={18} />
                Logout
              </button>
            </li>
          </>
        )}

      </ul>
    </nav>
  );
}

export default Navbar;

/* ================= STYLES ================= */

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "14px 40px",
  background: "rgba(15, 23, 42, 0.96)",
  backdropFilter: "blur(10px)",
  position: "sticky",
  top: 0,
  zIndex: 1000,
  borderBottom: "1px solid rgba(255,255,255,0.05)",
};

const logoWrapper = {
  display: "flex",
  alignItems: "center",
  gap: "14px",
  textDecoration: "none",
};

const logoIcon = {
  width: "48px",
  height: "48px",
  borderRadius: "14px",
  background:
    "linear-gradient(135deg, #2563eb, #1d4ed8)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
};

const logoText = {
  color: "#fff",
  fontSize: "22px",
  margin: 0,
  fontWeight: "700",
};

const logoSubText = {
  color: "#94a3b8",
  fontSize: "12px",
  marginTop: "2px",
};

const navLinksStyle = {
  display: "flex",
  alignItems: "center",
  gap: "18px",
  listStyle: "none",
  margin: 0,
};

const linkStyle = {
  color: "#cbd5e1",
  textDecoration: "none",
  fontWeight: "500",
  fontSize: "15px",
  transition: "0.3s",
};

const dashboardBtn = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  textDecoration: "none",
  background:
    "linear-gradient(135deg, #2563eb, #1d4ed8)",
  color: "#fff",
  padding: "10px 16px",
  borderRadius: "10px",
  fontWeight: "600",
  fontSize: "14px",
  boxShadow: "0 6px 16px rgba(37,99,235,0.35)",
};

const loginBtn = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  textDecoration: "none",
  color: "#e2e8f0",
  border: "1px solid #334155",
  padding: "10px 16px",
  borderRadius: "10px",
  fontWeight: "500",
  fontSize: "14px",
};

const registerBtn = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  textDecoration: "none",
  background:
    "linear-gradient(135deg, #16a34a, #15803d)",
  color: "#fff",
  padding: "10px 16px",
  borderRadius: "10px",
  fontWeight: "600",
  fontSize: "14px",
  boxShadow: "0 6px 16px rgba(22,163,74,0.35)",
};

const welcomeStyle = {
  color: "#38bdf8",
  fontWeight: "600",
  fontSize: "15px",
};

const logoutBtn = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  background:
    "linear-gradient(135deg, #ef4444, #dc2626)",
  border: "none",
  padding: "10px 16px",
  borderRadius: "10px",
  color: "#fff",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "14px",
};