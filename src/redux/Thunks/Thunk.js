import { createAction, createAsyncThunk } from "@reduxjs/toolkit";
import {
  changePassword,
  forgotPassword,
  login,
  logout,
  register,
  resetPassword,
  restoreSession,
  updateProfile,
} from "../Services/registerService.js";

const normalizeFieldErrors = (errors) => {
  if (!Array.isArray(errors)) return {};

  return errors.reduce((fieldErrors, item) => {
    if (
      item &&
      typeof item.field === "string" &&
      typeof item.message === "string"
    ) {
      fieldErrors[item.field] = fieldErrors[item.field]
        ? `${fieldErrors[item.field]} ${item.message}`
        : item.message;
    }

    return fieldErrors;
  }, {});
};

const getErrorPayload = (error) => {
  const response = error?.response;
  const body = response?.data;
  const status = response?.status;
  const fieldErrors = normalizeFieldErrors(body?.errors);

  let message = typeof body?.message === "string" ? body.message : "";
  if (!message && !response && error?.isAxiosError) {
    message = "Unable to reach the server. Check your connection and try again.";
  } else if (!message && status >= 500) {
    message = "The server could not complete the request. Please try again.";
  } else if (!message && (status === 400 || status === 422)) {
    message = "Please check the submitted details and try again.";
  } else if (!message && status === 409) {
    message = "An account with these details already exists.";
  } else if (!message && status === 401) {
    message = "The supplied credentials are not valid.";
  } else if (!message && status === 429) {
    message = "Too many attempts. Please wait and try again.";
  } else if (!message && status >= 400) {
    message = "The request could not be completed. Please try again.";
  } else if (!message) {
    message = error?.message || "The request failed. Please try again.";
  }

  return {
    message,
    code: typeof body?.errorCode === "string" ? body.errorCode : null,
    status: Number.isFinite(status) ? status : null,
    fieldErrors,
  };
};

const createAuthThunk = (type, request) =>
  createAsyncThunk(
    type,
    async (payload, { rejectWithValue }) => {
      try {
        return await request(payload);
      } catch (error) {
        return rejectWithValue(getErrorPayload(error));
      }
    },
    {
      condition: (_, { getState }) => {
        const { isLoading, isChangingPassword } = getState().auth;
        return !isLoading && !isChangingPassword;
      },
    },
  );

export const registerUser = createAuthThunk("auth/register", register);
export const loginUser = createAuthThunk("auth/login", login);
export const logoutUser = createAuthThunk("auth/logout", logout);
export const passwordChangeStarted = createAction("auth/passwordChangeStarted");
export const passwordChangeFinished = createAction("auth/passwordChangeFinished");

export const changePasswordUser = (passwords) => async (dispatch, getState) => {
  const { loginData, isLoading, isChangingPassword } = getState().auth;
  const userId = loginData?.user?.id;
  if (!userId) throw new Error("Sign in to change your password.");
  if (isLoading || isChangingPassword) {
    throw new Error("Please wait for the current request to finish.");
  }

  dispatch(passwordChangeStarted());
  let sessionEnded = false;
  try {
    const response = await changePassword(passwords, userId);
    sessionEnded = true;
    return response;
  } catch (error) {
    const failure = getErrorPayload(error);
    sessionEnded = failure.status === 401;
    throw failure;
  } finally {
    dispatch(passwordChangeFinished({ sessionEnded }));
  }
};

export const updateProfileUser = createAsyncThunk(
  "auth/updateProfile",
  async (updates, { getState, rejectWithValue }) => {
    const userId = getState().auth.loginData.user.id;
    try {
      return await updateProfile(updates, userId);
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
  {
    condition: (_, { getState }) => {
      const { loginData, isLoading, isUpdatingProfile } = getState().auth;
      return Boolean(loginData?.user?.id) && !isLoading && !isUpdatingProfile;
    },
  },
);
export const restoreSessionUser = createAsyncThunk(
  "auth/restoreSession",
  restoreSession,
  {
    condition: (_, { getState }) => {
      const { isLoading, loginData, sessionChecked } = getState().auth;
      return !isLoading && !loginData?.user && !sessionChecked;
    },
  },
);
export const forgotPasswordUser = createAuthThunk(
  "auth/forgotPassword",
  forgotPassword,
);
export const resetPasswordUser = createAuthThunk(
  "auth/resetPassword",
  resetPassword,
);

export default registerUser;
