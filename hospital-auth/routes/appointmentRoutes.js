const express = require("express");
const {
  appoint,
  getAppointments,
  finishAppointment,
  cancelAppointment
} = require("../controllers/appointmentController");

const router = express.Router();

router.post("/", appoint);
router.get("/", getAppointments);
router.patch("/:id/finish", finishAppointment);
router.patch("/:id/cancel", cancelAppointment);

module.exports = router;