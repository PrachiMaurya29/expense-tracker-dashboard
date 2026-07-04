// components/Navbar.jsx
// The top navigation bar showing the page title and logged-in user's name.

import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

const Navbar = ({ title }) => {
  const { user } = useAuth();

  return (
    <div className="navbar">
      <h1 className="navbar-title">{title}</h1>
      <div className="navbar-user">👤 {user?.name}</div>
    </div>
  );
};

export default Navbar;
