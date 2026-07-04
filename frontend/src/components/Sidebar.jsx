// components/Sidebar.jsx
// The left-hand navigation menu shown on every page after login.

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Sidebar.css";

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <h2 className="sidebar-logo">💰 ExpenseTracker</h2>
      <nav className="sidebar-nav">
        <NavLink to="/" end className="sidebar-link">
          Dashboard
        </NavLink>
        <NavLink to="/income" className="sidebar-link">
          Income
        </NavLink>
        <NavLink to="/expenses" className="sidebar-link">
          Expenses
        </NavLink>
        <NavLink to="/transactions" className="sidebar-link">
          Transactions
        </NavLink>
        <button onClick={handleLogout} className="sidebar-link logout-btn">
          Logout
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
