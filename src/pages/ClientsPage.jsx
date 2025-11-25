import React from "react";

import { useEffect, useState } from "react";
import ClientCard from "../components/ClientCard.jsx";

const API_URL = "http://localhost:4000";

const emptyClient = {
  name: "",
  type: "Employer",
  email: "",
  contact: "",
  status: "Active"
};

function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState(emptyClient);
  const [errors, setErrors] = useState({});
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const loadClients = async () => {
    const res = await fetch(`${API_URL}/clients`);
    const data = await res.json();
    setClients(data);
  };

  useEffect(() => {
    loadClients();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name) newErrors.name = "Name is required.";
    if (!form.email) newErrors.email = "Email is required.";
    if (!form.contact) newErrors.contact = "Contact is required.";
    if (!form.type) newErrors.type = "Type is required.";
    if (!form.status) newErrors.status = "Status is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    await fetch(`${API_URL}/clients`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    setForm(emptyClient);
    setErrors({});
    loadClients();
  };

  const filteredClients = clients.filter((c) => {
    const typeOk = typeFilter === "All" || c.type === typeFilter;
    const statusOk = statusFilter === "All" || c.status === statusFilter;
    return typeOk && statusOk;
  });

  return (
    <section className="page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Clients</h1>
          <p className="page-subtitle">
            View and register clients for healthcare plans.
          </p>
        </div>
        <div className="filter-bar">
          <div className="form-group">
            <label className="form-label">Filter by Type</label>
            <select
              className="form-select"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Employer">Employer</option>
              <option value="Individual">Individual</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Filter by Status</label>
            <select
              className="form-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </header>

      {/* Add client form */}
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Name *</label>
          <input
            name="name"
            className="form-input"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <div className="form-error">{errors.name}</div>}
        </div>

        <div className="form-group">
          <label className="form-label">Type *</label>
          <select
            name="type"
            className="form-select"
            value={form.type}
            onChange={handleChange}
          >
            <option value="Employer">Employer</option>
            <option value="Individual">Individual</option>
          </select>
          {errors.type && <div className="form-error">{errors.type}</div>}
        </div>

        <div className="form-group">
          <label className="form-label">Email *</label>
          <input
            type="email"
            name="email"
            className="form-input"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <div className="form-error">{errors.email}</div>}
        </div>

        <div className="form-group">
          <label className="form-label">Contact *</label>
          <input
            name="contact"
            className="form-input"
            value={form.contact}
            onChange={handleChange}
          />
          {errors.contact && (
            <div className="form-error">{errors.contact}</div>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Status *</label>
          <select
            name="status"
            className="form-select"
            value={form.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          {errors.status && <div className="form-error">{errors.status}</div>}
        </div>

        <div className="form-group" style={{ flexBasis: "100%" }}>
          <button type="submit" className="btn btn-primary">
            Add Client
          </button>
        </div>
      </form>

      {/* Clients list */}
      <div className="card-grid">
        {filteredClients.map((client) => (
          <ClientCard key={client.id} client={client} />
        ))}
      </div>
    </section>
  );
}

export default ClientsPage;
