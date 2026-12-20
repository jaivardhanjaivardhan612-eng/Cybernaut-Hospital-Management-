const Appointment = require("../models/Appointment");

// 1. APPOINT: Book a new doctor appointment
exports.appoint = async (req, res, next) => {
  try {
    const {
      patientName,
      patientEmail,
      doctorName,
      specialization,
      appointmentDate,
      timeSlot,
      reason
    } = req.body;

    if (
      !patientName ||
      !patientEmail ||
      !doctorName ||
      !specialization ||
      !appointmentDate ||
      !timeSlot
    ) {
      return res.status(400).json({
        message: "Patient details, doctor, date, and time slot are required"
      });
    }

    const normalizedEmail = String(patientEmail).trim().toLowerCase();

    // Prevent double-booking the same doctor at the exact same date & slot
    const slotTaken = await Appointment.findOne({
      doctorName: doctorName.trim(),
      appointmentDate,
      timeSlot,
      status: "APPOINTED"
    });

    if (slotTaken) {
      return res.status(409).json({
        message: "This doctor is already appointed for the selected date and time slot"
      });
    }

    const appointment = await Appointment.create({
      patientName: patientName.trim(),
      patientEmail: normalizedEmail,
      doctorName: doctorName.trim(),
      specialization: specialization.trim(),
      appointmentDate,
      timeSlot,
      reason: reason ? reason.trim() : "General Consultation",
      status: "APPOINTED"
    });

    return res.status(201).json({
      message: "Doctor appointment booked successfully",
      appointment
    });
  } catch (error) {
    next(error);
  }
};

// 2. LIST: Fetch all appointments (optionally filtered by patientEmail)
exports.getAppointments = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.patientEmail) {
      filter.patientEmail = String(req.query.patientEmail).trim().toLowerCase();
    }

    const appointments = await Appointment.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({ appointments });
  } catch (error) {
    next(error);
  }
};

// 3. FINISH: Mark an active appointment as COMPLETED
exports.finishAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    if (appointment.status === "CANCELLED") {
      return res.status(400).json({
        message: "Cannot finish an appointment that has already been cancelled"
      });
    }

    if (appointment.status === "COMPLETED") {
      return res.status(400).json({
        message: "Appointment is already marked as finished"
      });
    }

    appointment.status = "COMPLETED";
    await appointment.save();

    return res.status(200).json({
      message: "Appointment marked as finished",
      appointment
    });
  } catch (error) {
    next(error);
  }
};

// 4. CANCEL: Mark an active appointment as CANCELLED
exports.cancelAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    if (appointment.status === "COMPLETED") {
      return res.status(400).json({
        message: "Cannot cancel an appointment that is already finished"
      });
    }

    if (appointment.status === "CANCELLED") {
      return res.status(400).json({
        message: "Appointment is already cancelled"
      });
    }

    appointment.status = "CANCELLED";
    await appointment.save();

    return res.status(200).json({
      message: "Appointment cancelled successfully",
      appointment
    });
  } catch (error) {
    next(error);
  }
};