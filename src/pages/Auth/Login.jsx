import { Button, Input, useToast } from "@/components/ui";
import { useEffect, useRef } from "react";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { ReactIcons } from "@/utils/icons.js";
import { loginValidationSchema } from "@/_helpers/ValidationSchema.js";
import logo from "../../assets/image/png/logo.png";
import { clearAuthStatus, loginUser } from "@/redux";
import { Link, useLocation, useNavigate } from "react-router-dom";

const { Email, Password } = ReactIcons;

function Login() {
  const dispatch = useDispatch();
  const toast = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const accountCreated = searchParams.has("registered");
  const passwordReset = searchParams.has("password-reset");
  const handledRouteMessage = useRef(false);
  const { isLoading, isSuccess, error, successMessage } = useSelector(
    (state) => state.auth,
  );

  useEffect(() => {
    if (accountCreated || passwordReset) {
      if (handledRouteMessage.current) return;
      handledRouteMessage.current = true;

      toast.success(
        accountCreated
          ? "Your account was created. Please sign in."
          : "Your password was reset. Please sign in.",
      );
      dispatch(clearAuthStatus());

      const nextSearchParams = new URLSearchParams(location.search);
      nextSearchParams.delete("registered");
      nextSearchParams.delete("password-reset");
      const nextSearch = nextSearchParams.toString();
      navigate(
        `${location.pathname}${nextSearch ? `?${nextSearch}` : ""}${location.hash}`,
        { replace: true },
      );
      return;
    }

    if (!isSuccess) return;

    toast.success(successMessage || "Signed in successfully.");
    dispatch(clearAuthStatus());
    navigate("/dashboard", { replace: true });
  }, [
    accountCreated,
    dispatch,
    isSuccess,
    location.hash,
    location.pathname,
    location.search,
    navigate,
    passwordReset,
    successMessage,
    toast,
  ]);

  const formik = useFormik({
    initialValues: { identifier: "", password: "" },
    validationSchema: loginValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        await dispatch(loginUser(values)).unwrap();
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
        : error?.fieldErrors?.[name],
  });

  const fieldErrorNames = Object.keys(error?.fieldErrors ?? {});
  const hasKnownFieldErrors = fieldErrorNames.some((name) =>
    Object.hasOwn(formik.values, name),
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
          Welcome Back
        </h1>
        <p className="text-center font-semibold text-small  text-[var(--color-text-secondary)]">
          Sign in to continue making a difference.
        </p>
      </header>

      <form
        className="grid grid-cols-1 min-w-0 gap-5"
        noValidate
        onSubmit={handleSubmit}
      >
        <Input
          id="login-identifier"
          {...fieldProps("identifier")}
          autoComplete="username"
          placeholder="Email Address"
          leftIcon={<Email />}
          leftIconClassName="text-[var(--color-primary)]"
          size="sm"
          rounded="md"
          required
          showLengthCount={false}
          inputClassName="text-small placeholder:text-[var(--color-text-secondary)]"
        />
        <Input
          id="login-password"
          {...fieldProps("password")}
          type="password"
          leftIcon={<Password />}
          leftIconClassName="text-[var(--color-primary)]"
          autoComplete="current-password"
          placeholder="Password"
          size="sm"
          rounded="md"
          minLength={8}
          maxLength={128}
          required
          showLengthCount={false}
          inputClassName="text-small placeholder:text-[var(--color-text-secondary)]"
        />

        <div className="-mt-1 flex justify-end">
          <Link
            to="/forgot-password"
            className="text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:text-[var(--color-primary-hover)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          size="lg"
          loading={isLoading || formik.isSubmitting}
          loadingText="Signing in..."
          disabled={formik.isSubmitting}
          className="w-full justify-center"
        >
          Sign in
        </Button>
      </form>

      <p className="mt-6 break-words text-center text-sm text-[var(--color-text-secondary)]">
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          className="font-medium text-[var(--color-primary)] underline-offset-4 hover:text-[var(--color-primary-hover)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
        >
          Create one
        </Link>
      </p>
    </div>
  );
}

export default Login;
