const express = require("express");
const router = express.Router();

// In-memory store for Exercise 1 practice routes
const doctors = [
  { id: 1, name: "Dr. Priya Nair", specialization: "Cardiology", experience: "12 years" },
  { id: 2, name: "Dr. Karthik Rajan", specialization: "Orthopedics", experience: "8 years" },
  { id: 3, name: "Dr. Meera Sundaram", specialization: "Pediatrics", experience: "10 years" }
];

const patients = [];

// Exercise 1: GET /api/doctors
router.get("/doctors", (req, res) => {
  return res.status(200).json({ doctors });
});

// Exercise 1: POST /api/patients
router.post("/patients", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "Name and email are required"
    });
  }

  const newPatient = {
    id: patients.length + 1,
    name: String(name).trim(),
    email: String(email).trim().toLowerCase()
  };

  patients.push(newPatient);

  return res.status(201).json({
    message: "Patient added successfully",
    patient: newPatient
  });
});

module.exports = router;