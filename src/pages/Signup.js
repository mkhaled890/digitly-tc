import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import "../styles/Contact.css";
import "../styles/Auth.css";

function Signup({ setUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/signup", { name, email, password });
      const newUser = res.data.user;
      localStorage.setItem("digitlyUser", JSON.stringify(newUser));
      setUser(newUser);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="authPage">
      <div className="authCard">
        <span className="sectionTag">JOIN DIGITLY TC</span>
        <h1>
          Create <span className="blueHighlight">Account</span>
        </h1>
        <p className="authSubtitle">
          Save custom PC builds and track your hardware inquiries online.
        </p>

        <form onSubmit={handleSubmit} className="authForm">
          {error && <div className="authError">{error}</div>}

          <div className="inputGroup">
            <label htmlFor="signupName">Full Name</label>
            <input
              id="signupName"
              type="text"
              required
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="inputGroup">
            <label htmlFor="signupEmail">Email Address</label>
            <input
              id="signupEmail"
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="inputGroup">
            <label htmlFor="signupPassword">Password</label>
            <input
              id="signupPassword"
              type="password"
              required
              minLength={6}
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="submitBtn" disabled={loading}>
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="authFooterText">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
