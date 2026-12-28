import React, { useState } from "react";
import "./App.css";
import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import NavBar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import CustomBuilder from "./pages/CustomBuilder";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import AiAdvisor from "./pages/AiAdvisor";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("digitlyUser");
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem("digitlyUser");
    setUser(null);
  };

  return (
    <div className="App">
      <Router>
        <ScrollToTop />
        <NavBar user={user} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/ai-advisor" element={<AiAdvisor />} />
          <Route
            path="/custom-builder"
            element={<CustomBuilder user={user} />}
          />
          <Route path="/contact" element={<Contact user={user} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/signup" element={<Signup setUser={setUser} />} />
          <Route
            path="/dashboard"
            element={
              user ? <UserDashboard user={user} /> : <Navigate to="/login" />
            }
          />
          <Route
            path="/admin"
            element={
              user?.role === "admin" ? (
                <AdminDashboard user={user} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
