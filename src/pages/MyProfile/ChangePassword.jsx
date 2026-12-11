import { Button, Input } from "@/components/ui";
import { useFormik } from "formik";
import { ReactIcons } from "@/utils/icons.js";
import { changePasswordValidationSchema } from "@/_helpers/ValidationSchema.js";
import logo from "../../assets/image/png/logo.png";
import { Link } from "react-router-dom";

const { Password } = ReactIcons;

function ChangePassword({ inDialog = false, headingId }) {
  const Heading = inDialog ? "h2" : "h1";
  const formik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: changePasswordValidationSchema,
    onSubmit: (_values, { setStatus, setSubmitting }) => {
      setStatus("Password updates will be available later.");
      setSubmitting(false);
    },
  });

  const fieldProps = (name) => ({
    name,
    value: formik.values[name],
    onChange: formik.handleChange,
    onBlur: formik.handleBlur,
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
          minLength={8}
          maxLength={18}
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
          maxLength={18}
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
        <Button type="submit" size="lg" className="w-full justify-center">
          Update password
        </Button>
        {formik.status && (
          <p
            className="text-small text-[var(--color-text-secondary)]"
            role="status"
          >
            {formik.status}
          </p>
        )}
      </form>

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
