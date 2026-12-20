import { useEffect, useState } from "react";
import { Navigate, NavLink, Route, Routes } from "react-router-dom";
import "./App.css";
import { fetchDoctors } from "./services/appointmentService";
import PatientPage from "./pages/PatientPage";
import ReceptionistPage from "./pages/ReceptionistPage";

function App() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchDoctors()
      .then(setDoctors)
      .catch(() => setDoctors([]));
  }, []);

  const navLinkStyle = ({ isActive }) => ({
    padding: "8px 16px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "14px",
    background: isActive ? "#0284c7" : "#ffffff",
    color: isActive ? "#ffffff" : "#334155",
    border: "1px solid #cbd5e1"
  });

  return (
    <div className="page" style={{ flexDirection: "column", gap: "18px" }}>
      <nav style={{ display: "flex", gap: "12px" }}>
        <NavLink to="/patient" style={navLinkStyle}>
          Patient Page
        </NavLink>
        <NavLink to="/receptionist" style={navLinkStyle}>
          Receptionist Page
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/patient" replace />} />
        <Route path="/patient" element={<PatientPage doctors={doctors} />} />
        <Route
          path="/receptionist"
          element={<ReceptionistPage doctors={doctors} />}
        />
      </Routes>
    </div>
  );
}

export default App;