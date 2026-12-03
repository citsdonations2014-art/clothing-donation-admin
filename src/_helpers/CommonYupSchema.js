import * as Yup from "yup";

export const strongPasswordSchema = () =>
  Yup.string()
    .required("Password is required.")
    .min(8, "Password must be at least 8 characters.")
    .max(128, "Password must be at most 128 characters.")
    .matches(/[a-z]/, "Password must include a lowercase letter.")
    .matches(/[A-Z]/, "Password must include an uppercase letter.")
    .matches(/\d/, "Password must include a number.")
    .matches(/[^A-Za-z0-9]/, "Password must include a special character.");

export const confirmPasswordSchema = (passwordField = "password") =>
  Yup.string()
    .required("Please confirm your password.")
    .oneOf([Yup.ref(passwordField)], "Passwords do not match.");
