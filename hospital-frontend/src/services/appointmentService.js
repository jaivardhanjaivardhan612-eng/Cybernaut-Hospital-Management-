const API_BASE_URL = "http://localhost:3000/api";

export async function fetchDoctors() {
  const response = await fetch(`${API_BASE_URL}/doctors`);
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to load doctors");
  }
  return data.doctors || [];
}

export async function fetchAppointments(user) {
  const query =
    user.role === "PATIENT"
      ? `?patientEmail=${encodeURIComponent(user.email)}`
      : "";

  const response = await fetch(`${API_BASE_URL}/appointments${query}`);
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to load appointments");
  }
  return data.appointments || [];
}

export async function createAppointment(appointmentData) {
  const response = await fetch(`${API_BASE_URL}/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(appointmentData)
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to book appointment");
  }
  return data;
}

export async function updateAppointmentStatus(id, action) {
  // action is "finish" or "cancel"
  const response = await fetch(`${API_BASE_URL}/appointments/${id}/${action}`, {
    method: "PATCH"
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || `Failed to ${action} appointment`);
  }
  return data;
}