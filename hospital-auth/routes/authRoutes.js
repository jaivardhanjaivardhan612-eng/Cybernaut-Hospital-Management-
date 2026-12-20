const express = require("express");
const {
  healthCheck,
  register,
  registerReceptionist,
  login
} = require("../controllers/authController");

const router = express.Router();

router.get("/health", healthCheck);
router.post("/register", register);
router.post("/register-receptionist", registerReceptionist);
router.post("/login", login);

module.exports = router;