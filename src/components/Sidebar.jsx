import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserRoundPlus,
  Stethoscope,
  Bed,
  HeartPulse,
} from "lucide-react";

function Sidebar() {

  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Doctors",
      path: "/admin/doctors",
      icon: <Stethoscope size={20} />,
    },
    {
      name: "Patients",
      path: "/admin/patients",
      icon: <Bed size={20} />,
    },
    {
      name: "Add Doctor",
      path: "/admin/create-doctor",
      icon: <UserRoundPlus size={20} />,
    },
    {
      name: "Add Patient",
      path: "/admin/create-patient",
      icon: <Users size={20} />,
    },
  ];

  return (
    <div style={sidebarStyle}>

      {/* LOGO */}
      <div style={logoContainer}>
        <div style={logoIcon}>
          <HeartPulse size={26} />
        </div>

        <div>
          <h2 style={logoText}>
            HMS Admin
          </h2>

          <p style={logoSubtext}>
            Hospital Panel
          </p>
        </div>
      </div>

      {/* MENU */}
      <div style={menuContainer}>
        {menuItems.map((item) => {

          const active =
            location.pathname === item.path;

          return (
            <Link
              key={item.name}
              to={item.path}
              style={{
                ...linkStyle,
                background: active
                  ? "linear-gradient(135deg, #2563eb, #1d4ed8)"
                  : "transparent",

                color: active
                  ? "#fff"
                  : "#cbd5e1",

                boxShadow: active
                  ? "0 6px 16px rgba(37,99,235,0.35)"
                  : "none",
              }}
            >
              {item.icon}

              <span>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>

      {/* FOOTER */}
      <div style={footer}>
        HMS Admin Panel © 2026
      </div>

    </div>
  );
}

/* ================= STYLES ================= */

const sidebarStyle = {
  width: "240px",
  height: "100vh",
  background: "#0f172a",
  padding: "24px 18px",
  position: "fixed",
  top: 0,
  left: 0,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  borderRight: "1px solid rgba(255,255,255,0.05)",
};

const logoContainer = {
  display: "flex",
  alignItems: "center",
  gap: "14px",
  marginBottom: "35px",
};

const logoIcon = {
  width: "50px",
  height: "50px",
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

const logoSubtext = {
  color: "#94a3b8",
  fontSize: "13px",
  marginTop: "4px",
};

const menuContainer = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  flex: 1,
};

const linkStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  textDecoration: "none",
  padding: "14px 16px",
  borderRadius: "14px",
  fontWeight: "500",
  transition: "0.3s ease",
  fontSize: "15px",
};

const footer = {
  color: "#64748b",
  fontSize: "13px",
  textAlign: "center",
  marginTop: "20px",
};

export default Sidebar;