import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { API } from "../services/authServices";

function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ display: "flex", background: "#f4f6f9", minHeight: "100vh" }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div style={mainContent}>
        <h2 style={heading}>All Doctors </h2>

        {doctors.length === 0 ? (
          <p style={{ color: "#777" }}>No doctors found</p>
        ) : (
          <div style={grid}>
            {doctors.map((doc) => (
              <div key={doc._id} style={card}>
                <div style={avatar}>
                  {doc.name?.charAt(0).toUpperCase()}
                </div>

                <h3 style={{ marginBottom: "10px" }}>{doc.name}</h3>

                <p style={text}>
                  <strong>Specialization:</strong> {doc.specialization}
                </p>

                <p style={text}>
                  <strong>Experience:</strong> {doc.experience} years
                </p>

                <p style={text}>
                  <strong>Email:</strong> {doc.email}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* Styles */

const mainContent = {
  marginLeft: "240px",
  padding: "30px",
  width: "100%",
};

const heading = {
  marginBottom: "20px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
  gap: "20px",
};

const card = {
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  transition: "0.3s",
  cursor: "pointer",
};

const avatar = {
  width: "50px",
  height: "50px",
  borderRadius: "50%",
  background: "#2196F3",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "20px",
  fontWeight: "bold",
  marginBottom: "10px",
};

const text = {
  margin: "5px 0",
  fontSize: "14px",
  color: "#555",
};

export default AdminDoctors;