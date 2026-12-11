import apiClient from "./apiClient.js";

const isRecord = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const requestAuth = async (method, endpoint, payload, timeout) => {
  if (!import.meta.env?.VITE_API_BASE_URL?.trim()) {
    throw new Error(
      "Authentication API is not configured. Set VITE_API_BASE_URL in the admin environment.",
    );
  }

  const { data } = await apiClient.request({
    method,
    url: endpoint,
    data: payload,
    timeout,
  });

  if (isRecord(data) && data.success === false && typeof data.message === "string") {
    throw new Error(data.message);
  }

  if (!isRecord(data) || data.success !== true || typeof data.message !== "string") {
    throw new Error("The server returned an unexpected response. Please try again.");
  }

  return data;
};

const postAuth = (endpoint, payload) => requestAuth("post", endpoint, payload);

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

  if (!isRecord(response.data) || !isRecord(response.data.user)) {
    throw new Error("The server returned an unexpected login response. Please try again.");
  }

  return response;
};

const fetchSession = async () => {
  const timeout = 10000;
  let response;

  try {
    response = await requestAuth("get", "/auth/me", undefined, timeout);
  } catch (error) {
    if (error?.response?.status !== 401) throw error;
    response = await requestAuth("post", "/auth/refresh-token", undefined, timeout);
  }

  if (!isRecord(response.data?.user) || typeof response.data.user.id !== "string") {
    throw new Error("The server returned an unexpected session response.");
  }

  return response;
};

export const restoreSession = () =>
  globalThis.navigator?.locks
    ? navigator.locks.request("donation-admin-session", fetchSession)
    : fetchSession();

const withSessionRefresh = async (request, userId, sessionChangedMessage) => {
  try {
    return await request();
  } catch (error) {
    if (error?.response?.status !== 401) throw error;
    const session = await restoreSession();
    if (session.data.user.id !== userId) {
      throw new Error(sessionChangedMessage, { cause: error });
    }
    return request();
  }
};

export const updateProfile = async (updates, userId) => {
  const response = await withSessionRefresh(
    () => requestAuth("patch", "/auth/me", updates, 10000),
    userId,
    "Your session changed. Sign in again to update your profile.",
  );

  if (response.data?.user?.id !== userId) {
    throw new Error("Your session changed. Sign in again to view your profile.");
  }
  return response;
};

export const changePassword = (passwords, userId) =>
  withSessionRefresh(
    () => requestAuth("patch", "/auth/me/password", passwords, 10000),
    userId,
    "Your session changed. Sign in again to change your password.",
  );

export const forgotPassword = (payload) =>
  postAuth("/auth/forgot-password", {
    identifier: payload.identifier ?? payload.email,
  });

export const resetPassword = (payload) =>
  postAuth("/auth/reset-password", payload);

export const logout = () => postAuth("/auth/logout");

export default register;
