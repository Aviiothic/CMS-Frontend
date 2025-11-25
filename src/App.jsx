import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ClientsPage from "./pages/ClientsPage.jsx";
import PlansPage from "./pages/PlansPage.jsx";
import TicketsPage from "./pages/TicketsPage.jsx";
import Navbar from "./components/NavBar.jsx";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/clients" replace />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/plans" element={<PlansPage />} />
            <Route path="/tickets" element={<TicketsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
