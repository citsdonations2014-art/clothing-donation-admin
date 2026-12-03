import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "../Slices/authSlice.js";

const rootReducer = combineReducers({
  auth: authReducer,
});

export default rootReducer;
