import { useEffect, useState } from "react";
import { createAppointment } from "../services/appointmentService";

function AppointmentForm({ user, doctors, onBooked, onStatus }) {
  const isReceptionist = user.role === "RECEPTIONIST";

  const [booking, setBooking] = useState({
    patientName: isReceptionist ? "" : user.name,
    patientEmail: isReceptionist ? "" : user.email,
    doctorName: "",
    appointmentDate: "",
    timeSlot: "10:00 AM",
    reason: ""
  });

  useEffect(() => {
    if (doctors.length > 0 && !booking.doctorName) {
      setBooking((prev) => ({ ...prev, doctorName: doctors[0].name }));
    }
  }, [doctors, booking.doctorName]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    onStatus(null);

    const selectedDoctor = doctors.find((d) => d.name === booking.doctorName);
    if (!selectedDoctor) return;

    try {
      const data = await createAppointment({
        patientName: isReceptionist ? booking.patientName : user.name,
        patientEmail: isReceptionist ? booking.patientEmail : user.email,
        doctorName: selectedDoctor.name,
        specialization: selectedDoctor.specialization,
        appointmentDate: booking.appointmentDate,
        timeSlot: booking.timeSlot,
        reason: booking.reason
      });

      onStatus({ type: "success", text: data.message });
      setBooking((prev) => ({
        ...prev,
        patientName: isReceptionist ? "" : user.name,
        patientEmail: isReceptionist ? "" : user.email,
        appointmentDate: "",
        reason: ""
      }));
      onBooked();
    } catch (error) {
      onStatus({ type: "error", text: error.message });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      {isReceptionist && (
        <>
          <div className="field">
            <label htmlFor="patientName">Patient Full Name</label>
            <input
              id="patientName"
              type="text"
              placeholder="Enter patient name"
              value={booking.patientName}
              onChange={(e) =>
                setBooking({ ...booking, patientName: e.target.value })
              }
              required
            />
          </div>

          <div className="field">
            <label htmlFor="patientEmail">Patient Email</label>
            <input
              id="patientEmail"
              type="email"
              placeholder="patient@example.com"
              value={booking.patientEmail}
              onChange={(e) =>
                setBooking({ ...booking, patientEmail: e.target.value })
              }
              required
            />
          </div>
        </>
      )}

      <div className="field">
        <label htmlFor="doctorName">Select Doctor</label>
        <select
          id="doctorName"
          value={booking.doctorName}
          onChange={(e) =>
            setBooking({ ...booking, doctorName: e.target.value })
          }
          style={{
            padding: "10px 12px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1"
          }}
        >
          {doctors.map((doc) => (
            <option key={doc.id} value={doc.name}>
              {doc.name} ({doc.specialization})
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="appointmentDate">Appointment Date</label>
        <input
          id="appointmentDate"
          type="date"
          value={booking.appointmentDate}
          onChange={(e) =>
            setBooking({ ...booking, appointmentDate: e.target.value })
          }
          required
        />
      </div>

      <div className="field">
        <label htmlFor="timeSlot">Time Slot</label>
        <select
          id="timeSlot"
          value={booking.timeSlot}
          onChange={(e) =>
            setBooking({ ...booking, timeSlot: e.target.value })
          }
          style={{
            padding: "10px 12px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1"
          }}
        >
          <option value="10:00 AM">10:00 AM</option>
          <option value="11:30 AM">11:30 AM</option>
          <option value="02:00 PM">02:00 PM</option>
          <option value="04:30 PM">04:30 PM</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="reason">Reason for Visit</label>
        <input
          id="reason"
          type="text"
          placeholder="e.g., Regular checkup, fever"
          value={booking.reason}
          onChange={(e) => setBooking({ ...booking, reason: e.target.value })}
        />
      </div>

      <button type="submit" className="btn-primary">
        Appoint Doctor
      </button>
    </form>
  );
}

export default AppointmentForm;