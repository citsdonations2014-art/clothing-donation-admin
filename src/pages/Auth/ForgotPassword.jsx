import { Button, Input, useToast } from "@/components/ui";
import { useEffect } from "react";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { ReactIcons } from "@/utils/icons";
import { forgotPasswordValidationSchema } from "@/_helpers/ValidationSchema.js";
import logo from "../../assets/image/png/logo.png";
import { clearAuthStatus, forgotPasswordUser } from "@/redux";
import { Link } from "react-router-dom";

const { Email } = ReactIcons;

function ForgotPassword() {
  const dispatch = useDispatch();
  const toast = useToast();
  const { isLoading, isSuccess, error, successMessage } = useSelector(
    (state) => state.auth,
  );

  useEffect(() => {
    if (!isSuccess) return undefined;

    toast.success(
      successMessage || "If this account exists, a reset link has been sent.",
    );
    dispatch(clearAuthStatus());
  }, [dispatch, isSuccess, successMessage, toast]);

  const formik = useFormik({
    initialValues: { email: "" },
    validationSchema: forgotPasswordValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        await dispatch(forgotPasswordUser(values)).unwrap();
        resetForm();
      } catch {
        // The rejected thunk keeps the API message in Redux.
      }
    },
  });

  const fieldProps = (name) => ({
    name,
    value: formik.values[name],
    onChange: (event) => {
      if (error || isSuccess) dispatch(clearAuthStatus());
      formik.handleChange(event);
    },
    onBlur: formik.handleBlur,
    error:
      formik.touched[name] && formik.errors[name]
        ? formik.errors[name]
        : (error?.fieldErrors?.[name] ??
          (name === "email" ? error?.fieldErrors?.identifier : undefined)),
  });

  const hasKnownFieldErrors = Object.keys(error?.fieldErrors ?? {}).some(
    (name) => Object.hasOwn(formik.values, name) || name === "identifier",
  );

  const showGeneralError =
    error?.message &&
    !(hasKnownFieldErrors && (error.status === 400 || error.status === 422));

  useEffect(() => {
    if (!showGeneralError) return;

    toast.error(error.message);
    if (!hasKnownFieldErrors) dispatch(clearAuthStatus());
  }, [dispatch, error?.message, hasKnownFieldErrors, showGeneralError, toast]);

  const handleSubmit = (event) => {
    if (isLoading || formik.isSubmitting) {
      event.preventDefault();
      return;
    }

    formik.handleSubmit(event);
  };

  return (
    <div className="min-w-0">
      <header className="mb-7 space-y-2">
        <img
          src={logo}
          alt="Clothing Donation"
          className="mx-auto  h-28 w-36 object-contain md:h-28 md:w-52"
        />
        <h1 className="text-heading-2 font-bold text-center text-[var(--color-primary-dark)]">
          Forgot Your Password?
        </h1>
        <p className="text-center font-semibold text-small  text-[var(--color-text-secondary)]">
          Enter the email address on your account and we’ll help you reset your
          password.
        </p>
      </header>

      <form
        className="grid grid-cols-1 min-w-0 gap-5"
        noValidate
        onSubmit={handleSubmit}
      >
        <Input
          id="forgot-email"
          {...fieldProps("email")}
          type="email"
          autoComplete="email"
          placeholder="Email Address"
          leftIcon={<Email />}
          leftIconClassName="text-[var(--color-primary)]"
          maxLength={254}
          size="sm"
          rounded="md"
          required
          showLengthCount={false}
          inputClassName="text-sm"
        />
        <Button
          type="submit"
          size="lg"
          loading={isLoading || formik.isSubmitting}
          loadingText="Sending reset link..."
          disabled={formik.isSubmitting}
          className="w-full justify-center"
        >
          Send reset link
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[var(--color-text-secondary)]">
        Remembered your password?{" "}
        <Link
          to="/login"
          className="font-medium text-[var(--color-primary)] underline-offset-4 hover:text-[var(--color-primary-hover)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
        >
          Back to sign in
        </Link>
      </p>
    </div>
  );
}

export default ForgotPassword;
