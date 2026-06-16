import Sidebar from "./Sidebar";

function AdminLayout({ children }) {
  return (
    <div style={{ display: "flex" }}>
      
      {/* SIDEBAR */}
      <Sidebar />

      {/* CONTENT */}
      <div style={{ marginLeft: "240px", padding: "20px", width: "100%" }}>
        {children}
      </div>

    </div>
  );
}

export default AdminLayout;