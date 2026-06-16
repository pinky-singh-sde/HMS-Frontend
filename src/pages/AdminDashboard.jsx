import Sidebar from "../components/Sidebar";
import { useEffect, useState } from "react";
import { API } from "../services/authServices";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const pRes = await API.get("/patients");
      setPatients(pRes.data.data);

      const dRes = await API.get("/doctors");
      setDoctors(dRes.data.data);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        background: "#f1f5f9",
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <div style={mainContent}>
        
        {/* HEADER */}
        <div style={header}>
          <div>
            <h1 style={dashboardTitle}>
              Admin Dashboard 
            </h1>

            <p style={dashboardSubtitle}>
              Manage doctors, patients and hospital records
            </p>
          </div>
        </div>

        {/* STATS */}
        <div style={statsGrid}>
          
          <div
            style={{
              ...statCard,
              background:
                "linear-gradient(135deg, #2563eb, #1d4ed8)",
            }}
          >
            <h2 style={statNumber}>
              {doctors.length}
            </h2>

            <p style={statLabel}>
              Total Doctors
            </p>
          </div>

          <div
            style={{
              ...statCard,
              background:
                "linear-gradient(135deg, #16a34a, #15803d)",
            }}
          >
            <h2 style={statNumber}>
              {patients.length}
            </h2>

            <p style={statLabel}>
              Total Patients
            </p>
          </div>
        </div>

        {/* ================= DOCTORS ================= */}
        <div style={section}>
          
          <div style={sectionHeader}>
            <h2 style={sectionTitle}>
              Doctors
            </h2>

            <button
              style={viewAllBtn}
              onClick={() =>
                navigate("/admin/doctors")
              }
            >
              View All →
            </button>
          </div>

          <div style={grid}>
            {doctors.slice(0, 4).map((doc) => (
              <div key={doc._id} style={card}>
                
                <div style={avatar}>
                  {doc.name?.charAt(0).toUpperCase()}
                </div>

                <h3 style={cardTitle}>
                  {doc.name}
                </h3>

                <p style={text}>
                  {doc.specialization}
                </p>

              </div>
            ))}
          </div>
        </div>

        {/* ================= PATIENTS ================= */}
        <div style={section}>
          
          <div style={sectionHeader}>
            <h2 style={sectionTitle}>
              Patients
            </h2>

            <button
              style={viewAllBtn}
              onClick={() =>
                navigate("/admin/patients")
              }
            >
              View All →
            </button>
          </div>

          <div style={grid}>
            {patients.slice(0, 4).map((p) => (
              <div key={p._id} style={card}>
                
                <div
                  style={{
                    ...avatar,
                    background:
                      "linear-gradient(135deg, #16a34a, #15803d)",
                  }}
                >
                  {p.name?.charAt(0).toUpperCase()}
                </div>

                <h3 style={cardTitle}>
                  {p.name}
                </h3>

                <p style={text}>
                  {p.disease}
                </p>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const mainContent = {
  marginLeft: "240px",
  padding: "35px",
  width: "100%",
};

const header = {
  marginBottom: "30px",
};

const dashboardTitle = {
  fontSize: "34px",
  fontWeight: "700",
  color: "#0f172a",
  marginBottom: "8px",
};

const dashboardSubtitle = {
  color: "#64748b",
  fontSize: "16px",
};

const statsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "20px",
  marginBottom: "35px",
};

const statCard = {
  padding: "28px",
  borderRadius: "18px",
  color: "#fff",
  boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
};

const statNumber = {
  fontSize: "40px",
  marginBottom: "10px",
};

const statLabel = {
  fontSize: "16px",
  opacity: 0.9,
};

const section = {
  marginBottom: "40px",
};

const sectionHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px",
};

const sectionTitle = {
  fontSize: "24px",
  color: "#0f172a",
};

const viewAllBtn = {
  border: "none",
  background: "#dbeafe",
  color: "#2563eb",
  padding: "10px 16px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
  transition: "0.3s",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
  gap: "20px",
};

const card = {
  background: "#fff",
  padding: "22px",
  borderRadius: "18px",
  boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
  transition: "0.3s",
};

const avatar = {
  width: "55px",
  height: "55px",
  borderRadius: "50%",
  background:
    "linear-gradient(135deg, #2563eb, #1d4ed8)",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "700",
  fontSize: "22px",
  marginBottom: "15px",
};

const cardTitle = {
  fontSize: "20px",
  color: "#0f172a",
  marginBottom: "8px",
};

const text = {
  color: "#64748b",
  fontSize: "15px",
};

export default AdminDashboard;