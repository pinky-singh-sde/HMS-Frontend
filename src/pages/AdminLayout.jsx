import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div style={container}>
      
      <Sidebar />

      <div style={contentWrapper}>
        <div style={content}>
          <Outlet />
          
        </div>

        {/*  Footer inside layout */}
        <div style={footer}>
          © 2026 HMS. All rights reserved.
        </div>
      </div>

    </div>
  );
}

export default AdminLayout;

//
//STYLES
//

const container = {
  display: "flex",
// minHeight: "20vh"
};

const contentWrapper = {
  marginLeft: "240px",
  display: "flex",
  flexDirection: "column",
  width: "100%",
};

const content = {
  flex: 1, 
  padding: "30px",
  background: "#f5f7fb",
};

const footer = {
  background: "#0f172a",
  color: "#fff",
  textAlign: "center",
  padding: "15px",
};