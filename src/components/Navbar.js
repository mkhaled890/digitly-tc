import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import ReorderIcon from "@mui/icons-material/Reorder";
import appIcon from "../assets/app_icon.png";

import "../styles/NavBar.css";

function NavBar({ user, onLogout }) {
  const [openLinks, setOpenLinks] = useState(false);
  const navigate = useNavigate();

  const toggleNavBar = () => setOpenLinks(!openLinks);

  const handleSignOut = () => {
    onLogout();
    setOpenLinks(false);
    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="leftSide" id={openLinks ? "open" : "close"}>
        <Link to="/" className="brandLogo">
          <img
            src={appIcon}
            alt="Digitly TC Logo"
            style={{
              width: 32,
              height: 32,
              borderRadius: 6,
              objectFit: "cover",
            }}
          />
          <span>
            DIGITLY <strong style={{ color: "#2563eb" }}>TC</strong>
          </span>
        </Link>

        <div className="hiddenLinks">
          <NavLink to="/" end onClick={toggleNavBar}>
            Home
          </NavLink>
          <NavLink to="/services" onClick={toggleNavBar}>
            Services
          </NavLink>
          <NavLink to="/custom-builder" onClick={toggleNavBar}>
            PC Builder
          </NavLink>
          <NavLink
            to="/ai-advisor"
            className="aiNavBadge"
            onClick={toggleNavBar}
          >
            AI Advisor
          </NavLink>
          <NavLink to="/about" onClick={toggleNavBar}>
            About
          </NavLink>
          <NavLink to="/contact" onClick={toggleNavBar}>
            Contact
          </NavLink>
          {user ? (
            <>
              <NavLink
                to={user.role === "admin" ? "/admin" : "/dashboard"}
                onClick={toggleNavBar}
              >
                {user.role === "admin" ? "Admin Panel" : "Dashboard"}
              </NavLink>
              <button
                type="button"
                className="btnSmSecondary"
                onClick={handleSignOut}
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login" onClick={toggleNavBar}>
              Login
            </NavLink>
          )}
        </div>
      </div>

      <div className="rightSide">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/custom-builder">PC Builder</NavLink>
        <NavLink to="/ai-advisor" className="aiNavBadge">
          AI Advisor
        </NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        {user ? (
          <>
            <NavLink to={user.role === "admin" ? "/admin" : "/dashboard"}>
              {user.role === "admin" ? "Admin Panel" : "Dashboard"}
            </NavLink>
            <button
              type="button"
              onClick={handleSignOut}
              style={{
                display: "inline-flex",
                background: "transparent",
                border: "1px solid #262626",
                color: "#cbd5e1",
                padding: "6px 12px",
                borderRadius: 6,
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}

        <button onClick={toggleNavBar} aria-label="Toggle Menu">
          <ReorderIcon />
        </button>
      </div>
    </div>
  );
}

export default NavBar;
