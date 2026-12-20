import { useState } from "react";
import { loginUser, registerUser } from "../services/authService";

function AuthForm({ portalRole, onLoginSuccess, onStatus }) {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(false);

  const isReceptionist = portalRole === "receptionist";
  const roleLabel = isReceptionist ? "Receptionist" : "Patient";

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    onStatus(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    onStatus(null);

    try {
      if (mode === "login") {
        const data = await loginUser({
          email: formData.email,
          password: formData.password
        });

        const expectedRole = isReceptionist ? "RECEPTIONIST" : "PATIENT";
        if (data.user.role !== expectedRole) {
          onStatus({
            type: "error",
            text: `This account is registered as ${data.user.role}. Please use the ${data.user.role} portal.`
          });
          return;
        }

        onLoginSuccess(data.user);
      } else {
        const data = await registerUser(
          {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            password: formData.password,
            confirmPassword: formData.confirmPassword
          },
          isReceptionist
        );
        onStatus({ type: "success", text: data.message });
        setMode("login");
        setFormData({
          name: "",
          email: formData.email,
          phone: "",
          password: "",
          confirmPassword: ""
        });
      }
    } catch (error) {
      onStatus({
        type: "error",
        text: error.message || "Cannot connect to server on port 3000."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="tabs">
        <button
          type="button"
          className={mode === "login" ? "tab active" : "tab"}
          onClick={() => switchMode("login")}
        >
          {roleLabel} Login
        </button>
        <button
          type="button"
          className={mode === "register" ? "tab active" : "tab"}
          onClick={() => switchMode("register")}
        >
          Register {roleLabel}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="form">
        {mode === "register" && (
          <>
            <div className="field">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder={isReceptionist ? "Kavitha Devi" : "Ananya Kumar"}
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="phone">Phone Number (10 digits)</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="9876543210"
                value={formData.phone}
                onChange={handleChange}
                required
                pattern="[0-9]{10}"
              />
            </div>
          </>
        )}

        <div className="field">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="user@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Minimum 8 characters"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={8}
          />
        </div>

        {mode === "register" && (
          <div className="field">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Re-enter password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              minLength={8}
            />
          </div>
        )}

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading
            ? "Please wait..."
            : mode === "login"
            ? `Login as ${roleLabel}`
            : `Create ${roleLabel} Account`}
        </button>
      </form>
    </>
  );
}

export default AuthForm;