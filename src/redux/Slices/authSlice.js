import { createSlice } from "@reduxjs/toolkit";
import {
  forgotPasswordUser,
  loginUser,
  logoutUser,
  passwordChangeFinished,
  passwordChangeStarted,
  registerUser,
  resetPasswordUser,
  restoreSessionUser,
  updateProfileUser,
} from "../Thunks/Thunk.js";

const initialState = {
  isLoading: false,
  isChangingPassword: false,
  isUpdatingProfile: false,
  isSuccess: false,
  error: null,
  registrationData: null,
  loginData: null,
  successMessage: null,
  sessionChecked: false,
};

const setPending = (state) => {
  state.isLoading = true;
  state.isSuccess = false;
  state.error = null;
  state.successMessage = null;
};

const setRejected = (state, action) => {
  state.isLoading = false;
  state.isSuccess = false;
  state.error = action.payload ?? {
    message: action.error.message || "The request failed. Please try again.",
    code: null,
    status: null,
    fieldErrors: {},
  };
  state.successMessage = null;
};

const setFulfilled = (state, action) => {
  state.isLoading = false;
  state.isSuccess = true;
  state.error = null;
  state.successMessage = action.payload.message;
};

const setSignedOut = (state) => {
  state.isLoading = false;
  state.isSuccess = false;
  state.error = null;
  state.loginData = null;
  state.successMessage = null;
  state.sessionChecked = true;
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthStatus: (state) => {
      state.isSuccess = false;
      state.error = null;
      state.successMessage = null;
    },
    clearRegistrationStatus: (state) => {
      state.isSuccess = false;
      state.error = null;
      state.registrationData = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        setPending(state);
        state.registrationData = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        setFulfilled(state, action);
        state.registrationData = action.payload.data;
      })
      .addCase(registerUser.rejected, (state, action) => {
        setRejected(state, action);
        state.registrationData = null;
      })
      .addCase(loginUser.pending, (state) => {
        setPending(state);
        state.loginData = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        setFulfilled(state, action);
        state.loginData = action.payload.data;
        state.sessionChecked = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        setRejected(state, action);
        state.loginData = null;
      })
      .addCase(restoreSessionUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(restoreSessionUser.fulfilled, (state, action) => {
        state.loginData = action.payload.data;
      })
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(logoutUser.fulfilled, setSignedOut)
      .addCase(logoutUser.rejected, setRejected)
      .addCase(passwordChangeStarted, (state) => {
        state.isChangingPassword = true;
      })
      .addCase(passwordChangeFinished, (state, action) => {
        state.isChangingPassword = false;
        if (action.payload.sessionEnded) setSignedOut(state);
      })
      .addCase(updateProfileUser.pending, (state) => {
        state.isUpdatingProfile = true;
      })
      .addCase(updateProfileUser.fulfilled, (state, action) => {
        const { user } = action.payload.data;
        if (state.loginData?.user?.id === user.id) {
          state.loginData.user = user;
        }
      })
      .addCase(forgotPasswordUser.pending, setPending)
      .addCase(forgotPasswordUser.fulfilled, setFulfilled)
      .addCase(forgotPasswordUser.rejected, setRejected)
      .addCase(resetPasswordUser.pending, setPending)
      .addCase(resetPasswordUser.fulfilled, setFulfilled)
      .addCase(resetPasswordUser.rejected, setRejected)
      .addMatcher(restoreSessionUser.settled, (state) => {
        state.isLoading = false;
        state.sessionChecked = true;
      })
      .addMatcher(updateProfileUser.settled, (state) => {
        state.isUpdatingProfile = false;
      });
  },
});

export const { clearAuthStatus, clearRegistrationStatus } = authSlice.actions;
export default authSlice.reducer;
