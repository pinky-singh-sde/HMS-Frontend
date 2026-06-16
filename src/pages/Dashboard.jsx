import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div>
      <h2>Welcome {user?.name}</h2>
      <p>Role: {user?.role}</p>

      <button onClick={logout}>Logout</button>

      {user?.role === "ADMIN" && <h3>Admin Dashboard</h3>}
      {user?.role === "DOCTOR" && <h3>Doctor Dashboard</h3>}
      {user?.role === "PATIENT" && <h3>Patient Dashboard</h3>}
    </div>
  );
}

export default Dashboard;