import { Button, Input, useToast } from "@/components/ui";
import { useEffect } from "react";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { ReactIcons } from "@/utils/icons.js";
import { resetPasswordValidationSchema } from "@/_helpers/ValidationSchema.js";
import { clearAuthStatus, resetPasswordUser } from "@/redux";
import logo from "../../assets/image/png/logo.png";
import { Link, useLocation, useNavigate } from "react-router-dom";

const { Password } = ReactIcons;

function ResetPassword() {
  const dispatch = useDispatch();
  const toast = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoading, isSuccess, error } = useSelector(
    (state) => state.auth,
  );
  const token = new URLSearchParams(location.search).get("token") ?? "";

  const formik = useFormik({
    initialValues: { password: "", confirmPassword: "" },
    validationSchema: resetPasswordValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        await dispatch(resetPasswordUser({ ...values, token })).unwrap();
        resetForm();
        navigate("/login?password-reset=1", { replace: true });
      } catch {
        // The rejected thunk keeps the API message in Redux.
      }
    },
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
          Set a New Password
        </h1>
        <p className="text-center font-semibold text-small  text-[var(--color-text-secondary)]">
          Choose a new password to get back to your account.
        </p>
      </header>

      <form
        className="grid grid-cols-1 min-w-0 gap-5"
        noValidate
        onSubmit={handleSubmit}
      >
        <Input
          id="reset-password"
          name="password"
          value={formik.values.password}
          onChange={(event) => {
            if (error || isSuccess) dispatch(clearAuthStatus());
            formik.handleChange(event);
          }}
          onBlur={formik.handleBlur}
          error={
            formik.touched.password
              ? formik.errors.password
              : error?.fieldErrors?.password
          }
          type="password"
          autoComplete="new-password"
          placeholder="Password"
          leftIcon={<Password />}
          leftIconClassName="text-[var(--color-primary)]"
          minLength={8}
          maxLength={128}
          size="sm"
          rounded="md"
          required
          showLengthCount={false}
          inputClassName="text-sm"
        />
        <Input
          id="reset-confirm-password"
          name="confirmPassword"
          value={formik.values.confirmPassword}
          onChange={(event) => {
            if (error || isSuccess) dispatch(clearAuthStatus());
            formik.handleChange(event);
          }}
          onBlur={formik.handleBlur}
          error={
            formik.touched.confirmPassword
              ? formik.errors.confirmPassword
              : error?.fieldErrors?.confirmPassword
          }
          type="password"
          autoComplete="new-password"
          leftIcon={<Password />}
          leftIconClassName="text-[var(--color-primary)]"
          placeholder="New Password"
          minLength={8}
          maxLength={128}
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
          loadingText="Updating password..."
          disabled={formik.isSubmitting}
          className="w-full justify-center"
        >
          Update password
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[var(--color-text-secondary)]">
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

export default ResetPassword;
