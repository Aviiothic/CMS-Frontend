import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logoA from "../assets/logo.JPG"; 

function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const toggle = () => setOpen(prev => !prev);
  const close = () => setOpen(false);

  const goToClients = () => {
    navigate("/clients");
    close();
  };

  const linkClass = ({ isActive }) =>
    "nav-link " + (isActive ? "nav-link-active" : "");

  return (
    <header className="navbar">
      <div className="navbar-brand" onClick={goToClients} style={{ cursor: "pointer" }}>
        <img src={logoA} alt="Logo" className="navbar-logo-img" />
      </div>

      <button className="navbar-toggle" onClick={toggle} aria-label="Toggle navigation">
        ☰
      </button>

      <nav className={`navbar-links ${open ? "open" : ""}`}>
        <NavLink to="/clients" className={linkClass} onClick={close}>
          Clients
        </NavLink>
        <NavLink to="/plans" className={linkClass} onClick={close}>
          Plans
        </NavLink>
        <NavLink to="/tickets" className={linkClass} onClick={close}>
          Tickets
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
