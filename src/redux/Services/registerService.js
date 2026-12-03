import apiClient from "./apiClient.js";

const isRecord = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const postAuth = async (endpoint, payload) => {
  if (!import.meta.env?.VITE_API_BASE_URL?.trim()) {
    throw new Error(
      "Authentication API is not configured. Set VITE_API_BASE_URL in the admin environment.",
    );
  }

  const { data } = await apiClient.post(endpoint, payload);

  if (isRecord(data) && data.success === false && typeof data.message === "string") {
    throw new Error(data.message);
  }

  if (!isRecord(data) || data.success !== true || typeof data.message !== "string") {
    throw new Error("The server returned an unexpected response. Please try again.");
  }

  return data;
};

export const register = async (payload) => {
  const response = await postAuth("/auth/register", payload);

  if (!isRecord(response.data) || !isRecord(response.data.user)) {
    throw new Error(
      "The server returned an unexpected registration response. Please try again.",
    );
  }

  return response;
};

export const login = async (payload) => {
  const response = await postAuth("/auth/login", payload);

  if (
    !isRecord(response.data) ||
    !isRecord(response.data.user) ||
    typeof response.data.accessToken !== "string"
  ) {
    throw new Error("The server returned an unexpected login response. Please try again.");
  }

  return response;
};

export const forgotPassword = (payload) =>
  postAuth("/auth/forgot-password", {
    identifier: payload.identifier ?? payload.email,
  });

export const resetPassword = (payload) =>
  postAuth("/auth/reset-password", payload);

export default register;
