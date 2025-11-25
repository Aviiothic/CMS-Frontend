import React from "react";

import { useEffect, useState } from "react";

const emptyTicket = {
  client: "",
  issue_type: "",
  description: "",
  date: "",
  status: "Open"
};

function TicketForm({ initialData, onSave, onCancel, clients }) {
  const [form, setForm] = useState(emptyTicket);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
    } else {
      setForm(emptyTicket);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.client) newErrors.client = "Client is required.";
    if (!form.issue_type) newErrors.issue_type = "Issue type is required.";
    if (!form.description) newErrors.description = "Description is required.";
    if (!form.date) newErrors.date = "Date is required.";
    if (!form.status) newErrors.status = "Status is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(form);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Client *</label>
        <select
          name="client"
          className="form-select"
          value={form.client}
          onChange={handleChange}
        >
          <option value="">Select client</option>
          {clients.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.client && <div className="form-error">{errors.client}</div>}
      </div>

      <div className="form-group">
        <label className="form-label">Issue Type *</label>
        <input
          name="issue_type"
          className="form-input"
          value={form.issue_type}
          onChange={handleChange}
          placeholder="Billing, Coverage, etc."
        />
        {errors.issue_type && (
          <div className="form-error">{errors.issue_type}</div>
        )}
      </div>

      <div className="form-group" style={{ flexBasis: "100%" }}>
        <label className="form-label">Description *</label>
        <textarea
          name="description"
          className="form-textarea"
          value={form.description}
          onChange={handleChange}
        />
        {errors.description && (
          <div className="form-error">{errors.description}</div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Date *</label>
        <input
          type="date"
          name="date"
          className="form-input"
          value={form.date}
          onChange={handleChange}
        />
        {errors.date && <div className="form-error">{errors.date}</div>}
      </div>

      <div className="form-group">
        <label className="form-label">Status *</label>
        <select
          name="status"
          className="form-select"
          value={form.status}
          onChange={handleChange}
        >
          <option value="Open">Open</option>
          <option value="Resolved">Resolved</option>
        </select>
        {errors.status && <div className="form-error">{errors.status}</div>}
      </div>

      <div
        className="form-group"
        style={{ flexBasis: "100%", display: "flex", gap: "0.5rem" }}
      >
        <button type="submit" className="btn btn-primary">
          {initialData ? "Update Ticket" : "Add Ticket"}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TicketForm;
