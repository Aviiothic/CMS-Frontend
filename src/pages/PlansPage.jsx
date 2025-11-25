import React from "react";

import { useEffect, useState } from "react";
import PlanCard from "../components/PlanCard.jsx";

const API_URL = "http://localhost:4000";

function PlansPage() {
  const [plans, setPlans] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

  const loadPlans = async () => {
    const res = await fetch(`${API_URL}/plans`);
    const data = await res.json();
    setPlans(data);
  };

  useEffect(() => {
    loadPlans();
  }, []);

  const filteredPlans = plans.filter((p) => {
    if (statusFilter === "All") return true;
    return p.status === statusFilter;
  });

  return (
    <section className="page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Plans & Enrolments</h1>
          <p className="page-subtitle">
            View plan enrolments across clients and track status.
          </p>
        </div>
        <div className="filter-bar">
          <div className="form-group">
            <label className="form-label">Filter by Status</label>
            <select
              className="form-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Active">Active</option>
              <option value="Expired">Expired</option>
            </select>
          </div>
        </div>
      </header>

      <div className="card-grid">
        {filteredPlans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>
    </section>
  );
}

export default PlansPage;
