import * as Yup from "yup";
import {
  EMAIL_REGEX,
  FULL_NAME_REGEX,
  INDIAN_MOBILE_REGEX,
  normalizeMobileNumber,
} from "./Validations/Validation";
import { confirmPasswordSchema, strongPasswordSchema } from "./CommonYupSchema";

export const registerValidationSchema = Yup.object({
  fullName: Yup.string()
    .transform((value) => value?.trim().replace(/\s+/g, " "))
    .required("Full name is required.")
    .min(2, "Full name must be at least 2 characters.")
    .max(100, "Full name must be at most 100 characters.")
    .matches(FULL_NAME_REGEX, {
      message: "Enter a valid full name.",
      excludeEmptyString: true,
    }),
  email: Yup.string()
    .transform((value) => value?.trim().toLowerCase())
    .required("Email address is required.")
    .email("Enter a valid email address.")
    .max(254, "Email address must be at most 254 characters."),
  mobileNumber: Yup.string()
    .transform((value) => normalizeMobileNumber(value))
    .required("Mobile number is required.")
    .matches(
      INDIAN_MOBILE_REGEX,
      "Enter a valid 10-digit Indian mobile number.",
    ),
  password: strongPasswordSchema(),
  confirmPassword: Yup.string()
    .required("Please confirm your password.")
    .oneOf([Yup.ref("password")], "Passwords do not match."),
});

export const loginValidationSchema = Yup.object({
  identifier: Yup.string()
    .transform((value) => value?.trim())
    .required("Email or mobile number is required.")
    .test(
      "valid-login-identifier",
      "Enter a valid email address or mobile number.",
      (value) => {
        if (!value) return true;
        if (value.includes("@")) return EMAIL_REGEX.test(value.toLowerCase());
        return INDIAN_MOBILE_REGEX.test(normalizeMobileNumber(value));
      },
    ),
  password: Yup.string().required("Password is required."),
});

export const forgotPasswordValidationSchema = Yup.object({
  email: Yup.string()
    .transform((value) => value?.trim().toLowerCase())
    .required("Email address is required.")
    .matches(EMAIL_REGEX, "Enter a valid email address."),
});

export const resetPasswordValidationSchema = Yup.object({
  password: strongPasswordSchema(),
  confirmPassword: confirmPasswordSchema(),
});

export const changePasswordValidationSchema = Yup.object({
  currentPassword: Yup.string().required("Current password is required."),
  newPassword: strongPasswordSchema(),
  confirmPassword: confirmPasswordSchema("newPassword"),
});
