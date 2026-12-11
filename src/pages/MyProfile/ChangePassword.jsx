import { Button, Input, useToast } from "@/components/ui";
import { useFormik } from "formik";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { ReactIcons } from "@/utils/icons.js";
import { changePasswordValidationSchema } from "@/_helpers/ValidationSchema.js";
import { changePasswordUser, restoreSessionUser } from "@/redux";
import logo from "../../assets/image/png/logo.png";

const { Password } = ReactIcons;

function ChangePassword({ inDialog = false, headingId }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const { loginData, sessionChecked, isLoading } = useSelector(
    (state) => state.auth,
  );
  const user = loginData?.user;
  const Heading = inDialog ? "h2" : "h1";

  useEffect(() => {
    if (!inDialog && !user && !sessionChecked && !isLoading) {
      dispatch(restoreSessionUser());
    }
  }, [dispatch, inDialog, isLoading, sessionChecked, user]);

  const formik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: changePasswordValidationSchema,
    onSubmit: async (values, { resetForm, setErrors, setStatus }) => {
      setStatus(undefined);
      try {
        const response = await dispatch(changePasswordUser(values));
        resetForm();
        toast.success(response.message);
        navigate("/login", { replace: true });
      } catch (error) {
        if (error?.status === 401) {
          resetForm();
          toast.error("Your session has ended. Please sign in again.");
          navigate("/login", { replace: true });
          return;
        }
        const fieldErrors = error?.fieldErrors ?? {};
        if (Object.keys(values).some((name) => fieldErrors[name])) {
          setErrors(fieldErrors);
        } else {
          setStatus(
            error?.message || "Unable to update your password. Please try again.",
          );
        }
      }
    },
  });

  const fieldProps = (name) => ({
    name,
    value: formik.values[name],
    onChange: (event) => {
      if (formik.status) formik.setStatus(undefined);
      formik.handleChange(event);
    },
    onBlur: formik.handleBlur,
    disabled: formik.isSubmitting,
    error:
      formik.touched[name] && formik.errors[name]
        ? formik.errors[name]
        : undefined,
  });

  return (
    <div className="min-w-0">
      <header className={`mb-6 space-y-2 ${inDialog ? "pe-8" : "text-center"}`}>
        {!inDialog && (
          <img
            src={logo}
            alt="Clothing Donation"
            className="mx-auto h-28 w-36 object-contain md:h-28 md:w-52"
          />
        )}
        <Heading
          id={headingId}
          className={`${inDialog ? "text-heading-3" : "text-heading-2"} font-semibold text-[var(--color-primary-dark)]`}
        >
          Change Your Password
        </Heading>
      </header>

      {user ? (
        <form
          className="grid grid-cols-1 min-w-0 gap-5"
          noValidate
          onSubmit={formik.handleSubmit}
        >
          <Input
            id="change-current-password"
            {...fieldProps("currentPassword")}
            type="password"
            autoComplete="current-password"
            placeholder="Current Password"
            leftIcon={<Password />}
            leftIconClassName="text-[var(--color-primary)]"
            size="sm"
            maxLength={128}
            rounded="md"
            required
            showLengthCount={false}
            inputClassName="text-small"
          />
          <Input
            id="change-new-password"
            {...fieldProps("newPassword")}
            type="password"
            autoComplete="new-password"
            placeholder="New Password"
            leftIcon={<Password />}
            leftIconClassName="text-[var(--color-primary)]"
            minLength={8}
            maxLength={128}
            size="sm"
            rounded="md"
            required
            showLengthCount={false}
            inputClassName="text-small"
          />
          <Input
            id="change-confirm-password"
            {...fieldProps("confirmPassword")}
            type="password"
            autoComplete="new-password"
            placeholder="Confirm New Password"
            leftIcon={<Password />}
            leftIconClassName="text-[var(--color-primary)]"
            minLength={8}
            maxLength={128}
            size="sm"
            rounded="md"
            required
            showLengthCount={false}
            inputClassName="text-small"
          />
          <Button
            type="submit"
            size="lg"
            loading={formik.isSubmitting}
            loadingText="Updating password..."
            className="w-full justify-center"
          >
            Update password
          </Button>
          {formik.status && (
            <p
              className="text-small text-[var(--error)]"
              role="alert"
            >
              {formik.status}
            </p>
          )}
        </form>
      ) : (
        <p
          className="text-center text-small text-[var(--color-text-secondary)]"
          role="status"
        >
          {sessionChecked
            ? "Sign in to change your password."
            : "Checking session…"}
        </p>
      )}

      {!inDialog && (
        <p className="mt-6 text-center text-small text-[var(--color-text-secondary)]">
          <Link
            to="/login"
            className="font-medium text-[var(--color-primary)] underline-offset-4 hover:text-[var(--color-primary-hover)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
          >
            Back to sign in
          </Link>
        </p>
      )}
    </div>
  );
}

export default ChangePassword;
