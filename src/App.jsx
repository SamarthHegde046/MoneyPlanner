import React, { useState, useEffect } from "react";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";
import "./App.css";

/**
 * Main App Component with routing logic
 */
function App() {
  const [currentPage, setCurrentPage] = useState("login");
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      setCurrentPage("dashboard");
    }
  }, []);

  const handleLoginSuccess = (token, user) => {
    setToken(token);
    setUser(user);
    setCurrentPage("dashboard");
  };

  const handleRegisterSuccess = (token, user) => {
    setToken(token);
    setUser(user);
    setCurrentPage("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    setCurrentPage("login");
  };

  return (
    <div className="App">
      {currentPage === "login" && (
        <LoginPage
          onLoginSuccess={handleLoginSuccess}
          onRegisterClick={() => setCurrentPage("register")}
        />
      )}

      {currentPage === "register" && (
        <RegisterPage onRegisterSuccess={handleRegisterSuccess} />
      )}

      {currentPage === "dashboard" && user && token && (
        <Dashboard user={user} token={token} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
