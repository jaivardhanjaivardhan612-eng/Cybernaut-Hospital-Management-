import { useState } from "react";
import { fetchAppointments } from "../services/appointmentService";
import AuthForm from "../components/AuthForm";
import AppointmentForm from "../components/AppointmentForm";
import AppointmentList from "../components/AppointmentList";

function PatientPage({ doctors }) {
  const [patient, setPatient] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [statusMessage, setStatusMessage] = useState(null);

  const refreshAppointments = async (currentPatient = patient) => {
    if (!currentPatient) return;
    try {
      const list = await fetchAppointments(currentPatient);
      setAppointments(list);
    } catch {
      setAppointments([]);
    }
  };

  const handleLoginSuccess = (loggedInPatient) => {
    setPatient(loggedInPatient);
    setStatusMessage(null);
    refreshAppointments(loggedInPatient);
  };

  const handleLogout = () => {
    setPatient(null);
    setAppointments([]);
    setStatusMessage(null);
  };

  return (
    <div className="card" style={{ maxWidth: patient ? "540px" : "420px" }}>
      <div className="header">
        <span className="badge">Patient Portal</span>
        <h1>{patient ? "My Appointments" : "Patient Access"}</h1>
        <p className="subtitle">
          {patient
            ? `Welcome, ${patient.name} (${patient.email})`
            : "Book and manage your doctor appointments"}
        </p>
      </div>

      {statusMessage && (
        <div className={`alert ${statusMessage.type}`}>
          {statusMessage.text}
        </div>
      )}

      {patient ? (
        <div>
          <AppointmentForm
            user={patient}
            doctors={doctors}
            onBooked={() => refreshAppointments()}
            onStatus={setStatusMessage}
          />

          <AppointmentList
            appointments={appointments}
            onUpdated={() => refreshAppointments()}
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
          portalRole="patient"
          onLoginSuccess={handleLoginSuccess}
          onStatus={setStatusMessage}
        />
      )}
    </div>
  );
}

export default PatientPage;