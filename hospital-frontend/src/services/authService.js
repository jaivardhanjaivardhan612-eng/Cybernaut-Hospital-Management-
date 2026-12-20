const AUTH_BASE_URL = "http://localhost:3000/api/auth";

export async function loginUser(credentials) {
  const response = await fetch(`${AUTH_BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials)
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }
  return data;
}

export async function registerUser(userData, isReceptionist = false) {
  const endpoint = isReceptionist ? "/register-receptionist" : "/register";

  const response = await fetch(`${AUTH_BASE_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData)
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }
  return data;
}