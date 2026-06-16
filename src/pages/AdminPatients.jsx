import { useEffect, useState } from "react";
import { API } from "../services/authServices";
import Sidebar from "../components/Sidebar";

function AdminPatients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await API.get("/patients");
      setPatients(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ display: "flex", background: "#f4f6f9", minHeight: "100vh" }}>
      <Sidebar />

      <div style={mainContent}>
        <h2 style={{ marginBottom: "20px" }}>All Patients </h2>

        {patients.length === 0 ? (
          <p style={{ color: "#777" }}>No patients found</p>
        ) : (
          <div style={grid}>
            {patients.map((p) => (
              <div key={p._id} style={card}>
                <div style={avatar}>
                  {p.name?.charAt(0).toUpperCase()}
                </div>

                <h3 style={{ marginBottom: "10px" }}>{p.name}</h3>

                <p style={text}>
                  <strong>Age:</strong> {p.age}
                </p>

                <p style={text}>
                  <strong>Disease:</strong> {p.disease}
                </p>

                <p style={text}>
                  <strong>Doctor:</strong>{" "}
                  {p.doctorAssigned?.name || "N/A"}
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
};

const avatar = {
  width: "50px",
  height: "50px",
  borderRadius: "50%",
  background: "#4CAF50",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "18px",
  fontWeight: "bold",
  marginBottom: "10px",
};

const text = {
  margin: "5px 0",
  fontSize: "14px",
  color: "#555",
};

export default AdminPatients;