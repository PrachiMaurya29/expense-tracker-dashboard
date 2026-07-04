// context/AuthContext.jsx
// This context stores information about the currently logged-in user
// and makes it available to any component in the app (no need for Redux).

import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

// Custom hook so components can easily use: const { user, login, logout } = useAuth();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load, check if user info is already saved in localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Called after successful login/register
  const login = (userData) => {
    // userData contains { _id, name, email, token }
    const { token, ...userInfo } = userData;
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userInfo));
    setUser(userInfo);
  };

  // Called when user clicks Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
