import { Button, Input } from "@/components/ui";
import { useFormik } from "formik";
import { ReactIcons } from "@/utils/icons.js";
import { changePasswordValidationSchema } from "@/_helpers/ValidationSchema.js";
import logo from "../../assets/image/png/logo.png";
import { Link } from "react-router-dom";

const { Password } = ReactIcons;

function ChangePassword() {
  const formik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: changePasswordValidationSchema,
    onSubmit: (_values, { setSubmitting }) => {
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
      <header className="mb-7 space-y-2">
        <img
          src={logo}
          alt="Clothing Donation"
          className="mx-auto  h-28 w-36 object-contain md:h-28 md:w-52"
        />
        <h1 className="text-heading-2 font-bold text-center text-[var(--color-primary-dark)]">
          Change Your Password
        </h1>
        <p className="text-center font-semibold text-small  text-[var(--color-text-secondary)]">
          Choose a new password to keep your account secure.
        </p>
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
          leftIcon={<Password />}
          leftIconClassName="text-[var(--color-primary)]"
          placeholder="Current Password"
          size="sm"
          minLength={8}
          maxLength={18}
          rounded="md"
          required
          showLengthCount={false}
          inputClassName="text-sm"
        />
        <Input
          id="change-new-password"
          {...fieldProps("newPassword")}
          type="password"
          autoComplete="new-password"
          leftIcon={<Password />}
          leftIconClassName="text-[var(--color-primary)]"
          placeholder="New Password"
          minLength={8}
          maxLength={18}
          size="sm"
          rounded="md"
          required
          showLengthCount={false}
          inputClassName="text-sm"
        />
        <Input
          id="change-confirm-password"
          {...fieldProps("confirmPassword")}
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
        <Button type="submit" size="lg" className="w-full justify-center">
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

export default ChangePassword;
