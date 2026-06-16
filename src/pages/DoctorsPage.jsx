import React, { useEffect, useState } from "react";
import { getDoctors } from "../services/hospitalServices";

function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    specialization: "",
  });

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const data = await getDoctors();
      setDoctors(data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 TEMP (frontend only add)
  const handleAddDoctor = () => {
    if (!form.name || !form.email) return alert("Fill all fields");

    const newDoctor = {
      _id: Date.now(),
      ...form,
    };

    setDoctors([...doctors, newDoctor]);
    setForm({ name: "", email: "", specialization: "" });
  };

  const handleDelete = (id) => {
    setDoctors(doctors.filter((doc) => doc._id !== id));
  };

  return (
    <div>
      <h1>Doctors Management 👨‍⚕️</h1>

      {/* ➕ ADD FORM */}
      <div style={formContainer}>
        <input
          type="text"
          name="name"
          placeholder="Doctor Name"
          value={form.name}
          onChange={handleChange}
          style={input}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={input}
        />

        <input
          type="text"
          name="specialization"
          placeholder="Specialization"
          value={form.specialization}
          onChange={handleChange}
          style={input}
        />

        <button onClick={handleAddDoctor} style={addBtn}>
          Add Doctor
        </button>
      </div>

      {/* 📋 TABLE */}
      <div style={tableWrapper}>
        <table style={table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Specialization</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {doctors.length > 0 ? (
              doctors.map((doc) => (
                <tr key={doc._id}>
                  <td>{doc.name}</td>
                  <td>{doc.email}</td>
                  <td>{doc.specialization || "—"}</td>
                  <td>
                    <button
                      style={deleteBtn}
                      onClick={() => handleDelete(doc._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center" }}>
                  No doctors found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DoctorsPage;

//
// 🎨 STYLES
//

const formContainer = {
  display: "flex",
  gap: "10px",
  margin: "20px 0",
  flexWrap: "wrap",
};

const input = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  minWidth: "200px",
};

const addBtn = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "10px 15px",
  borderRadius: "6px",
  cursor: "pointer",
};

const tableWrapper = {
  marginTop: "20px",
  background: "#fff",
  borderRadius: "10px",
  padding: "15px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const deleteBtn = {
  background: "#ef4444",
  color: "#fff",
  border: "none",
  padding: "6px 10px",
  borderRadius: "5px",
  cursor: "pointer",
};