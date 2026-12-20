const bcrypt = require("bcryptjs");
const User = require("../models/User");

// Exercise 1: Health check endpoint
exports.healthCheck = (req, res) => {
  return res.status(200).json({ status: "OK" });
};

// Shared helper to validate and create a user with a trusted backend role
async function createUserWithRole(req, res, next, assignedRole) {
  try {
    const { name, email, phone, password, confirmPassword, role } = req.body;

    // Exercise 4: Prevent public registration from selecting ADMIN
    if (role && role.toUpperCase() === "ADMIN") {
      return res.status(403).json({
        message: "Selecting ADMIN role is not allowed"
      });
    }

    if (!name || !email || !phone || !password || !confirmPassword) {
      return res.status(400).json({
        message: "Name, email, phone, password, and confirmPassword are required"
      });
    }

    // Exercise 4: Validate phone number (10 digits)
    const cleanedPhone = String(phone).trim();
    if (!/^[0-9]{10}$/.test(cleanedPhone)) {
      return res.status(400).json({
        message: "Phone number must be exactly 10 digits"
      });
    }

    // Exercise 2: Password length check
    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters"
      });
    }

    // Exercise 2: Confirm password check (do not save confirmPassword)
    if (password !== confirmPassword) {
      return res.status(400).json({
        message: "Password and confirmPassword do not match"
      });
    }

    // Exercise 2: Normalize email
    const normalizedEmail = String(email).trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      phone: cleanedPhone,
      password: hashedPassword,
      role: assignedRole
    });

    return res.status(201).json({
      message: `${assignedRole} registration successful`,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }
    next(error);
  }
}

// Public Patient Registration (forces PATIENT role)
exports.register = (req, res, next) => {
  return createUserWithRole(req, res, next, "PATIENT");
};

// Exercise 4: Receptionist Registration (assigns RECEPTIONIST via trusted backend logic)
exports.registerReceptionist = (req, res, next) => {
  return createUserWithRole(req, res, next, "RECEPTIONIST");
};

// Exercise 3: Login with generic error message
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    return res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};