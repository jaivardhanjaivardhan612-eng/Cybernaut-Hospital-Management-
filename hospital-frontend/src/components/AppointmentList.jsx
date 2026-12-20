import { updateAppointmentStatus } from "../services/appointmentService";

function AppointmentList({ appointments, onUpdated, onStatus }) {
  const handleAction = async (id, action) => {
    onStatus(null);
    try {
      const data = await updateAppointmentStatus(id, action);
      onStatus({ type: "success", text: data.message });
      onUpdated();
    } catch (error) {
      onStatus({ type: "error", text: error.message });
    }
  };

  return (
    <div style={{ marginTop: "24px" }}>
      <h3 style={{ fontSize: "16px", marginBottom: "10px", color: "#0f172a" }}>
        Appointments ({appointments.length})
      </h3>

      {appointments.length === 0 ? (
        <p className="note">No appointments booked yet.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {appointments.map((apt) => (
            <div key={apt._id} className="profile-details">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <strong>{apt.doctorName}</strong>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "700",
                    color:
                      apt.status === "COMPLETED"
                        ? "#166534"
                        : apt.status === "CANCELLED"
                        ? "#991b1b"
                        : "#0369a1"
                  }}
                >
                  {apt.status}
                </span>
              </div>
              <p>
                {apt.specialization} • {apt.appointmentDate} at {apt.timeSlot}
              </p>
              <p>
                Patient: {apt.patientName} ({apt.reason})
              </p>

              {apt.status === "APPOINTED" && (
                <div style={{ display: "flex", gap: "8px", marginTop: "6px" }}>
                  <button
                    type="button"
                    onClick={() => handleAction(apt._id, "finish")}
                    style={{
                      flex: 1,
                      padding: "8px",
                      border: "none",
                      borderRadius: "6px",
                      background: "#16a34a",
                      color: "#fff",
                      fontWeight: "600",
                      cursor: "pointer"
                    }}
                  >
                    Finish
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction(apt._id, "cancel")}
                    style={{
                      flex: 1,
                      padding: "8px",
                      border: "none",
                      borderRadius: "6px",
                      background: "#dc2626",
                      color: "#fff",
                      fontWeight: "600",
                      cursor: "pointer"
                    }}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AppointmentList;