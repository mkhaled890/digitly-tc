import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import "../styles/Dashboard.css";

function UserDashboard({ user }) {
  const [builds, setBuilds] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadBuilds = useCallback(async () => {
    try {
      const res = await api.get(`/builds/user/${user.id}`);
      setBuilds(res.data);
    } catch (err) {
      console.error("Failed to fetch builds:", err);
    } finally {
      setLoading(false);
    }
  }, [user.id]);

  useEffect(() => {
    loadBuilds();
  }, [loadBuilds]);

  const handleDeleteBuild = async (id) => {
    if (!window.confirm("Delete this saved build?")) return;
    try {
      await api.delete(`/builds/${id}`);
      loadBuilds();
    } catch (err) {
      console.error("Delete build failed:", err);
    }
  };

  return (
    <div className="dashboardPage">
      <div className="dashboardHeader">
        <div>
          <span className="sectionTag">USER DASHBOARD</span>
          <h1>
            Welcome, <span className="blueHighlight">{user.name}</span>
          </h1>
          <p className="dashboardSubtitle">
            {user.email} • Saved PC configurations synced with MySQL
          </p>
        </div>
        <Link to="/custom-builder" className="btnPrimary">
          + New Custom Build
        </Link>
      </div>

      <div className="dashCard">
        <h2>My Saved Builds ({builds.length})</h2>
        {loading ? (
          <p className="emptyText">Loading your builds...</p>
        ) : builds.length === 0 ? (
          <p className="emptyText">
            No saved builds yet. Head to the{" "}
            <Link to="/custom-builder" style={{ color: "#3b82f6" }}>
              PC Builder
            </Link>{" "}
            to configure and save your first rig.
          </p>
        ) : (
          <div className="tableWrapper">
            <table className="dashTable">
              <thead>
                <tr>
                  <th>Build Name</th>
                  <th>CPU</th>
                  <th>GPU</th>
                  <th>RAM</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {builds.map((b) => (
                  <tr key={b.id}>
                    <td>
                      <strong>{b.build_name}</strong>
                    </td>
                    <td>{b.cpu_name || "—"}</td>
                    <td>{b.gpu_name || "—"}</td>
                    <td>{b.ram_name || "—"}</td>
                    <td>${Number(b.total_price).toFixed(2)}</td>
                    <td>
                      <span className="statusBadge">{b.status}</span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btnSmDanger"
                        onClick={() => handleDeleteBuild(b.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserDashboard;
