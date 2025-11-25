import React from "react";

import { useEffect, useState } from "react";
import TicketForm from "../components/TicketForm.jsx";

const API_URL = "http://localhost:4000";

function TicketsPage() {
  const [tickets, setTickets] = useState([]);
  const [clients, setClients] = useState([]);
  const [editingTicket, setEditingTicket] = useState(null);

  const loadTickets = async () => {
    const res = await fetch(`${API_URL}/tickets`);
    const data = await res.json();
    setTickets(data);
  };

  const loadClients = async () => {
    const res = await fetch(`${API_URL}/clients`);
    const data = await res.json();
    setClients(data);
  };

  useEffect(() => {
    loadTickets();
    loadClients();
  }, []);

  const handleSaveTicket = async (ticket) => {
    if (ticket.id) {
      // update existing
      await fetch(`${API_URL}/tickets/${ticket.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ticket)
      });
    } else {
      // create new
      await fetch(`${API_URL}/tickets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ticket)
      });
    }

    setEditingTicket(null);
    loadTickets();
  };

  const handleEditClick = (ticket) => {
    setEditingTicket(ticket);
  };

  const handleCancelEdit = () => {
    setEditingTicket(null);
  };

  return (
    <section className="page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Support Tickets</h1>
          <p className="page-subtitle">
            Track issues, escalations, and resolutions for clients.
          </p>
        </div>
      </header>

      <TicketForm
        initialData={editingTicket}
        onSave={handleSaveTicket}
        onCancel={editingTicket ? handleCancelEdit : undefined}
        clients={clients}
      />

      <div className="ticket-list">
        {tickets.map((t) => (
          <article key={t.id} className="card">
            <div className="card-header">
              <div>
                <h3 className="card-title">
                  {t.issue_type} – {t.client}
                </h3>
                <div className="card-meta">Date: {t.date}</div>
              </div>
              <span
                className={
                  "status-pill " +
                  (t.status === "Open" ? "status-open" : "status-resolved")
                }
              >
                {t.status}
              </span>
            </div>
            <div className="card-body">
              <div>{t.description}</div>
              <div className="ticket-actions">
                <button
                  className="btn-link"
                  type="button"
                  onClick={() => handleEditClick(t)}
                >
                  Edit
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default TicketsPage;
