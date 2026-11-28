
import api from "./api";

export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", credentials);

  const token = response.data.token;

  if (!token) {
    throw new Error("JWT token was not returned");
  }

  const payloadPart = token.split(".")[1]
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  const payload = JSON.parse(
    atob(payloadPart.padEnd(Math.ceil(payloadPart.length / 4) * 4, "="))
  );

  if (!payload.role) {
    throw new Error("User role not found in JWT");
  }

  localStorage.setItem("token", token);
  localStorage.setItem("role", payload.role);
  localStorage.setItem("username", payload.sub);

  return {
    token,
    role: payload.role,
    username: payload.sub,
  };
};

export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("username");
};
