import { useState } from "react";
import { fetchAppointments } from "../services/appointmentService";
import AuthForm from "../components/AuthForm";
import AppointmentForm from "../components/AppointmentForm";
import AppointmentList from "../components/AppointmentList";

function ReceptionistPage({ doctors }) {
  const [receptionist, setReceptionist] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [statusMessage, setStatusMessage] = useState(null);

  const refreshAllAppointments = async (currentStaff = receptionist) => {
    if (!currentStaff) return;
    try {
      const list = await fetchAppointments(currentStaff);
      setAppointments(list);
    } catch {
      setAppointments([]);
    }
  };

  const handleLoginSuccess = (loggedInStaff) => {
    setReceptionist(loggedInStaff);
    setStatusMessage(null);
    refreshAllAppointments(loggedInStaff);
  };

  const handleLogout = () => {
    setReceptionist(null);
    setAppointments([]);
    setStatusMessage(null);
  };

  return (
    <div className="card" style={{ maxWidth: receptionist ? "580px" : "420px" }}>
      <div className="header">
        <span className="badge" style={{ background: "#fef3c7", color: "#92400e" }}>
          Front Desk Portal
        </span>
        <h1>{receptionist ? "Receptionist Desk" : "Receptionist Access"}</h1>
        <p className="subtitle">
          {receptionist
            ? `On Duty: ${receptionist.name} (${receptionist.role})`
            : "Manage patient bookings, completions, and cancellations"}
        </p>
      </div>

      {statusMessage && (
        <div className={`alert ${statusMessage.type}`}>
          {statusMessage.text}
        </div>
      )}

      {receptionist ? (
        <div>
          <AppointmentForm
            user={receptionist}
            doctors={doctors}
            onBooked={() => refreshAllAppointments()}
            onStatus={setStatusMessage}
          />

          <AppointmentList
            appointments={appointments}
            onUpdated={() => refreshAllAppointments()}
            onStatus={setStatusMessage}
          />

          <button
            type="button"
            className="btn-secondary"
            style={{ marginTop: "18px" }}
            onClick={handleLogout}
          >
            Log Out
          </button>
        </div>
      ) : (
        <AuthForm
          portalRole="receptionist"
          onLoginSuccess={handleLoginSuccess}
          onStatus={setStatusMessage}
        />
      )}
    </div>
  );
}

export default ReceptionistPage;