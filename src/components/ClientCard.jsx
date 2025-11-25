import React from "react";

function ClientCard({ client }) {
  const { name, type, email, contact, status } = client;

  return (
    <article className="card">
      <div className="card-header">
        <h3 className="card-title">{name}</h3>
        <span className="card-badge">{type}</span>
      </div>
      <div className="card-body">
        <div className="card-meta">Email: {email}</div>
        <div className="card-meta">Contact: {contact}</div>
        <div style={{ marginTop: "0.3rem" }}>
          <span
            className={
              "status-pill " +
              (status === "Active" ? "status-active" : "status-inactive")
            }
          >
            {status}
          </span>
        </div>
      </div>
    </article>
  );
}

export default ClientCard;
