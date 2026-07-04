// components/DashboardLayout.jsx
// A shared layout that wraps every private page with the Sidebar + Navbar.

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import "./DashboardLayout.css";

const DashboardLayout = ({ title, children }) => {
  return (
    <div className="layout-container">
      <Sidebar />
      <div className="layout-main">
        <Navbar title={title} />
        <div className="layout-content">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
