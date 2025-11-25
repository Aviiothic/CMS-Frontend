import React from "react";
  
function PlanCard({ plan }) {
  const { client, plan_name, start_date, end_date, status } = plan;

  return (
    <article className="card">
      <div className="card-header">
        <h3 className="card-title">{plan_name}</h3>
        <span className="card-badge">{client}</span>
      </div>
      <div className="card-body">
        <div className="card-meta">Start: {start_date}</div>
        <div className="card-meta">End: {end_date}</div>
        <div style={{ marginTop: "0.3rem" }}>
          <span
            className={
              "status-pill " +
              (status === "Active" ? "status-active" : "status-expired")
            }
          >
            {status}
          </span>
        </div>
      </div>
    </article>
  );
}

export default PlanCard;
