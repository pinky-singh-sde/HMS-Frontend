import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import { getPatients } from "../services/hospitalServices";
import { API } from "../services/authServices";

function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    name: "",
    age: "",
    phoneNo: "",
    gender: "",
    disease: "",
    doctorAssigned: "",
  });

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await getPatients();
      setPatients(res || []);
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

  const handleAdd = async () => {
    try {
      await API.post("/patients", form);
      setForm({
        name: "",
        age: "",
        phoneNo: "",
        gender: "",
        disease: "",
        doctorAssigned: "",
      });
      fetchPatients();
    } catch (error) {
      console.log(error);
      alert("Error adding patient");
    }
  };

  return (
    <AdminLayout>
      <div style={container}>
        <h1>Patients Management 🏥</h1>

        {/* ✅ Add Patient Form */}
        <div style={formBox}>
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            style={input}
          />

          <input
            name="age"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
            style={input}
          />

          <input
            name="phoneNo"
            placeholder="Phone Number"
            value={form.phoneNo}
            onChange={handleChange}
            style={input}
          />

          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            style={input}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Others">Others</option>
          </select>

          <input
            name="disease"
            placeholder="Disease"
            value={form.disease}
            onChange={handleChange}
            style={input}
          />

          <input
            name="doctorAssigned"
            placeholder="Doctor ID"
            value={form.doctorAssigned}
            onChange={handleChange}
            style={input}
          />

          <button style={btn} onClick={handleAdd}>
            Add Patient
          </button>
        </div>


        <table style={table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Phone</th>
              <th>Gender</th>
              <th>Disease</th>
              <th>Doctor</th>
              <th>Admitted</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.phoneNo}</td>
                <td>{p.gender}</td>
                <td>{p.disease}</td>
                <td>{p.doctorAssigned?.name || "N/A"}</td>
                <td>
                  {new Date(p.admittedDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default PatientsPage;





/* ✅ STYLES */

const container = {
  padding: "30px",
};

const formBox = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: "10px",
  marginBottom: "20px",
};

const input = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const btn = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "10px",
  borderRadius: "6px",
  cursor: "pointer",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};
