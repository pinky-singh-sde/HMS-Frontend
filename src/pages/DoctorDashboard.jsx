import React, { useEffect, useState } from "react";

import {
  Users,
  Phone,
  HeartPulse,
  Calendar,
  UserRound,
  Activity,
} from "lucide-react";

import { getPatients } from "../services/hospitalServices";

function DoctorDashboard() {

  const [patients, setPatients] = useState([]);

  const [loading, setLoading] = useState(true);


  // ==========================================
  // FETCH PATIENTS
  // ==========================================
  useEffect(() => {

    fetchPatients();

  }, []);


  const fetchPatients = async () => {

    try {

      const res = await getPatients();

      setPatients(res);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };


  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7fb",
        padding: "35px",
      }}
    >

      {/* HEADER */}
      <div
        style={{
          marginBottom: "30px",
        }}
      >

        <h1
          style={{
            fontSize: "34px",
            color: "#1976d2",
            marginBottom: "8px",
          }}
        >
          Doctor Dashboard
        </h1>

        <p
          style={{
            color: "#666",
            fontSize: "15px",
          }}
        >
          Manage and monitor assigned patients
        </p>

      </div>


      {/* STATS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginBottom: "35px",
        }}
      >

        {/* TOTAL PATIENTS */}
        <div
          style={{
            background:
              "linear-gradient(135deg, #1976d2, #42a5f5)",
            color: "#fff",
            padding: "25px",
            borderRadius: "18px",
            boxShadow: "0 4px 18px rgba(0,0,0,0.08)",
          }}
        >

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >

            <div>
              <h3
                style={{
                  margin: 0,
                  fontSize: "18px",
                }}
              >
                Total Patients
              </h3>

              <h1
                style={{
                  marginTop: "10px",
                  fontSize: "42px",
                }}
              >
                {patients.length}
              </h1>
            </div>

            <Users size={55} />

          </div>

        </div>


        {/* ACTIVE CASES */}
        <div
          style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "18px",
            boxShadow: "0 4px 18px rgba(0,0,0,0.08)",
          }}
        >

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >

            <div>
              <h3
                style={{
                  margin: 0,
                  color: "#444",
                }}
              >
                Active Cases
              </h3>

              <h1
                style={{
                  marginTop: "10px",
                  color: "#1976d2",
                }}
              >
                {patients.length}
              </h1>
            </div>

            <Activity
              size={50}
              color="#1976d2"
            />

          </div>

        </div>

      </div>


      {/* SECTION TITLE */}
      <div
        style={{
          marginBottom: "20px",
        }}
      >

        <h2
          style={{
            color: "#222",
          }}
        >
          Assigned Patients
        </h2>

      </div>


      {/* LOADING */}
      {loading && (

        <div
          style={{
            background: "#fff",
            padding: "30px",
            borderRadius: "14px",
            textAlign: "center",
            boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
          }}
        >
          Loading patients...
        </div>

      )}


      {/* EMPTY */}
      {!loading && patients.length === 0 && (

        <div
          style={{
            background: "#fff",
            padding: "40px",
            borderRadius: "16px",
            textAlign: "center",
            boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
          }}
        >

          <Users
            size={55}
            color="#1976d2"
          />

          <h2
            style={{
              marginTop: "15px",
              color: "#333",
            }}
          >
            No Patients Assigned
          </h2>

          <p
            style={{
              color: "#666",
              marginTop: "8px",
            }}
          >
            Patients assigned to this doctor
            will appear here.
          </p>

        </div>

      )}


      {/* PATIENT CARDS */}
      {!loading && patients.length > 0 && (

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "25px",
          }}
        >

          {patients.map((p) => (

            <div
              key={p._id}
              style={{
                background: "#fff",
                borderRadius: "18px",
                padding: "24px",
                boxShadow: "0 4px 18px rgba(0,0,0,0.08)",
                transition: "0.3s",
              }}
            >

              {/* TOP */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  marginBottom: "22px",
                }}
              >

                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    background: "#1976d2",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                  }}
                >
                  <UserRound size={30} />
                </div>

                <div>

                  <h2
                    style={{
                      margin: 0,
                      color: "#222",
                    }}
                  >
                    {p.name}
                  </h2>

                  <p
                    style={{
                      margin: 0,
                      color: "#777",
                      fontSize: "14px",
                    }}
                  >
                    Patient Record
                  </p>

                </div>

              </div>


              {/* DETAILS */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "15px",
                }}
              >

                {/* DISEASE */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >

                  <HeartPulse
                    size={18}
                    color="#1976d2"
                  />

                  <span>
                    <strong>Disease:</strong>{" "}
                    {p.disease}
                  </span>

                </div>


                {/* PHONE */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >

                  <Phone
                    size={18}
                    color="#1976d2"
                  />

                  <span>
                    <strong>Phone:</strong>{" "}
                    {p.phoneNo}
                  </span>

                </div>


                {/* ADMITTED */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >

                  <Calendar
                    size={18}
                    color="#1976d2"
                  />

                  <span>
                    <strong>Admitted:</strong>{" "}
                    {new Date(
                      p.admittedDate
                    ).toLocaleDateString()}
                  </span>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default DoctorDashboard;