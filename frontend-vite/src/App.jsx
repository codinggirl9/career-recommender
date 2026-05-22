import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Navbar from "./components/Navbar";

function App() {
  const [userId, setUserId] = useState(null);

  // Restore session on refresh
  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    if (storedUserId) {
      setUserId(storedUserId);
    }
  }, []);

  const handleLogout = () => {
    setUserId(null);
  };

  return (
    <Router>
      {userId && <Navbar userId={userId} onLogout={handleLogout} />}

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/login"
          element={
            userId ? (
              <Navigate to="/dashboard" />
            ) : (
              <Login setUserId={setUserId} />
            )
          }
        />

        <Route
          path="/dashboard"
          element={
            userId ? (
              <Dashboard userId={userId} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
