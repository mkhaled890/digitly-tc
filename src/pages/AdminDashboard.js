import React, { useEffect, useState } from "react";
import api from "../api";
import "../styles/Dashboard.css";

const EMPTY_PART = {
  id: "",
  category: "cpus",
  name: "",
  socket: "",
  ramType: "",
  wattage: "",
  maxWattage: "",
  price: "",
};

function AdminDashboard({ user }) {
  const [activeTab, setActiveTab] = useState("components");
  const [components, setComponents] = useState([]);
  const [builds, setBuilds] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [users, setUsers] = useState([]);

  const [form, setForm] = useState(EMPTY_PART);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState("");

  const loadAll = async () => {
    try {
      const [cRes, bRes, iRes, uRes] = await Promise.all([
        api.get("/components"),
        api.get("/builds"),
        api.get("/inquiries"),
        api.get("/users"),
      ]);
      setComponents(cRes.data);
      setBuilds(bRes.data);
      setInquiries(iRes.data);
      setUsers(uRes.data);
    } catch (err) {
      console.error("Admin load error:", err);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const flash = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(""), 3000);
  };

  // --- Components CRUD ---
  const handleComponentSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        wattage: form.wattage ? Number(form.wattage) : null,
        maxWattage: form.maxWattage ? Number(form.maxWattage) : null,
        price: Number(form.price),
      };
      if (editingId) {
        await api.put(`/components/${editingId}`, payload);
        flash("Component updated!");
      } else {
        await api.post("/components", payload);
        flash("Component added!");
      }
      setForm(EMPTY_PART);
      setEditingId(null);
      loadAll();
    } catch (err) {
      flash(err.response?.data?.error || "Failed to save component.");
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      id: item.id,
      category: item.category,
      name: item.name,
      socket: item.socket || "",
      ramType: item.ramType || "",
      wattage: item.wattage ?? "",
      maxWattage: item.maxWattage ?? "",
      price: item.price,
    });
  };

  const handleDeleteComponent = async (id) => {
    if (!window.confirm(`Delete component ${id}?`)) return;
    await api.delete(`/components/${id}`);
    flash("Component deleted.");
    loadAll();
  };

  // --- Builds ---
  const handleBuildStatus = async (id, status) => {
    await api.put(`/builds/${id}/status`, { status });
    flash("Build status updated.");
    loadAll();
  };

  const handleDeleteBuild = async (id) => {
    if (!window.confirm("Delete this build?")) return;
    await api.delete(`/builds/${id}`);
    loadAll();
  };

  // --- Inquiries ---
  const handleInquiryStatus = async (id, status) => {
    await api.put(`/inquiries/${id}/status`, { status });
    flash("Inquiry status updated.");
    loadAll();
  };

  const handleDeleteInquiry = async (id) => {
    if (!window.confirm("Delete this inquiry?")) return;
    await api.delete(`/inquiries/${id}`);
    loadAll();
  };

  // --- Users ---
  const handleRoleChange = async (id, role) => {
    await api.put(`/users/${id}/role`, { role });
    flash("User role updated.");
    loadAll();
  };

  const handleDeleteUser = async (id) => {
    if (id === user.id)
      return flash("You cannot delete your own admin account.");
    if (!window.confirm("Delete this user?")) return;
    await api.delete(`/users/${id}`);
    loadAll();
  };

  return (
    <div className="dashboardPage">
      <div className="dashboardHeader">
        <div>
          <span className="sectionTag">RBAC ADMIN PANEL</span>
          <h1>
            Digitly TC <span className="blueHighlight">Admin Dashboard</span>
          </h1>
          <p className="dashboardSubtitle">
            Manage PC hardware catalog, user builds, inquiries, and account
            roles.
          </p>
        </div>
        {msg && <span className="statusBadge">{msg}</span>}
      </div>

      <div className="tabBar">
        <button
          className={`tabBtn ${activeTab === "components" ? "activeTab" : ""}`}
          onClick={() => setActiveTab("components")}
        >
          Components ({components.length})
        </button>
        <button
          className={`tabBtn ${activeTab === "builds" ? "activeTab" : ""}`}
          onClick={() => setActiveTab("builds")}
        >
          Saved Builds ({builds.length})
        </button>
        <button
          className={`tabBtn ${activeTab === "inquiries" ? "activeTab" : ""}`}
          onClick={() => setActiveTab("inquiries")}
        >
          Inquiries ({inquiries.length})
        </button>
        <button
          className={`tabBtn ${activeTab === "users" ? "activeTab" : ""}`}
          onClick={() => setActiveTab("users")}
        >
          Users ({users.length})
        </button>
      </div>

      {activeTab === "components" && (
        <>
          <div className="dashCard">
            <h2>
              {editingId
                ? `Edit Component (${editingId})`
                : "Add New Component"}
            </h2>
            <form onSubmit={handleComponentSubmit}>
              <div className="adminFormGrid">
                <input
                  placeholder="ID (e.g. cpu-17)"
                  required
                  disabled={!!editingId}
                  value={form.id}
                  onChange={(e) => setForm({ ...form, id: e.target.value })}
                />
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                >
                  <option value="cpus">cpus</option>
                  <option value="motherboards">motherboards</option>
                  <option value="ram">ram</option>
                  <option value="gpus">gpus</option>
                  <option value="storage">storage</option>
                  <option value="psus">psus</option>
                </select>
                <input
                  placeholder="Component Name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  type="number"
                  step="0.01"
                  placeholder="Price ($)"
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
                <input
                  placeholder="Socket (optional)"
                  value={form.socket}
                  onChange={(e) => setForm({ ...form, socket: e.target.value })}
                />
                <input
                  placeholder="RAM Type (DDR4/DDR5)"
                  value={form.ramType}
                  onChange={(e) =>
                    setForm({ ...form, ramType: e.target.value })
                  }
                />
                <input
                  type="number"
                  placeholder="Wattage TDP (optional)"
                  value={form.wattage}
                  onChange={(e) =>
                    setForm({ ...form, wattage: e.target.value })
                  }
                />
                <input
                  type="number"
                  placeholder="PSU Max W (optional)"
                  value={form.maxWattage}
                  onChange={(e) =>
                    setForm({ ...form, maxWattage: e.target.value })
                  }
                />
              </div>
              <button type="submit" className="btnSm">
                {editingId ? "Update Component" : "Add Component"}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btnSmSecondary"
                  onClick={() => {
                    setEditingId(null);
                    setForm(EMPTY_PART);
                  }}
                >
                  Cancel
                </button>
              )}
            </form>
          </div>

          <div className="dashCard">
            <h2>Catalog Items</h2>
            <div className="tableWrapper">
              <table className="dashTable">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Category</th>
                    <th>Name</th>
                    <th>Specs</th>
                    <th>Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {components.map((c) => (
                    <tr key={c.id}>
                      <td>{c.id}</td>
                      <td>
                        <span className="statusBadge">{c.category}</span>
                      </td>
                      <td>{c.name}</td>
                      <td>
                        {[
                          c.socket,
                          c.ramType,
                          c.wattage && `${c.wattage}W`,
                          c.maxWattage && `${c.maxWattage}W PSU`,
                        ]
                          .filter(Boolean)
                          .join(" • ") || "—"}
                      </td>
                      <td>${Number(c.price).toFixed(2)}</td>
                      <td>
                        <button className="btnSm" onClick={() => startEdit(c)}>
                          Edit
                        </button>
                        <button
                          className="btnSmDanger"
                          onClick={() => handleDeleteComponent(c.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activeTab === "builds" && (
        <div className="dashCard">
          <h2>All User Saved Builds</h2>
          <div className="tableWrapper">
            <table className="dashTable">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Build</th>
                  <th>CPU / GPU</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {builds.map((b) => (
                  <tr key={b.id}>
                    <td>
                      {b.user_name}
                      <br />
                      <small style={{ color: "#94a3b8" }}>{b.user_email}</small>
                    </td>
                    <td>{b.build_name}</td>
                    <td>
                      {b.cpu_name || "—"} / {b.gpu_name || "—"}
                    </td>
                    <td>${Number(b.total_price).toFixed(2)}</td>
                    <td>
                      <select
                        className="inlineSelect"
                        value={b.status}
                        onChange={(e) =>
                          handleBuildStatus(b.id, e.target.value)
                        }
                      >
                        <option value="Saved">Saved</option>
                        <option value="Requested">Requested</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>
                    <td>
                      <button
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
        </div>
      )}

      {activeTab === "inquiries" && (
        <div className="dashCard">
          <h2>Contact Inquiries</h2>
          <div className="tableWrapper">
            <table className="dashTable">
              <thead>
                <tr>
                  <th>From</th>
                  <th>Topic</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inq) => (
                  <tr key={inq.id}>
                    <td>
                      {inq.full_name}
                      <br />
                      <small style={{ color: "#94a3b8" }}>{inq.email}</small>
                    </td>
                    <td>{inq.inquiry_type}</td>
                    <td style={{ maxWidth: 280 }}>{inq.message}</td>
                    <td>
                      <select
                        className="inlineSelect"
                        value={inq.status}
                        onChange={(e) =>
                          handleInquiryStatus(inq.id, e.target.value)
                        }
                      >
                        <option value="New">New</option>
                        <option value="Reviewed">Reviewed</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                    <td>
                      <button
                        className="btnSmDanger"
                        onClick={() => handleDeleteInquiry(inq.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "users" && (
        <div className="dashCard">
          <h2>Registered Users</h2>
          <div className="tableWrapper">
            <table className="dashTable">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>{u.id}</td>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      <select
                        className="inlineSelect"
                        value={u.role}
                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      >
                        <option value="user">user</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                    <td>
                      <button
                        className="btnSmDanger"
                        onClick={() => handleDeleteUser(u.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
