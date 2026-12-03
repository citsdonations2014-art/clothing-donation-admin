import { Button, Input } from "@/components/ui";
import { useFormik } from "formik";
import { ReactIcons } from "@/utils/icons.js";
import { changePasswordValidationSchema } from "@/_helpers/ValidationSchema.js";
import logo from "../../assets/image/png/logo.png";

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

  return (
    <div className="min-w-0">
      <header className="mb-7 space-y-2">
        <img
          src={logo}
          alt="Clothing Donation"
          className="mx-auto  h-32 w-48 object-contain md:h-40 md:w-60"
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
          name="currentPassword"
          value={formik.values.currentPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.currentPassword
              ? formik.errors.currentPassword
              : undefined
          }
          type="password"
          autoComplete="current-password"
          leftIcon={<Password />}
          leftIconClassName="text-[var(--color-primary)]"
          placeholder="Current Password"
          size="sm"
          rounded="md"
          required
          showLengthCount={false}
          inputClassName="text-sm"
        />
        <Input
          id="change-new-password"
          name="newPassword"
          value={formik.values.newPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.newPassword ? formik.errors.newPassword : undefined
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
        <Input
          id="change-confirm-password"
          name="confirmPassword"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.confirmPassword
              ? formik.errors.confirmPassword
              : undefined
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
        <Button type="submit" size="lg" className="w-full justify-center">
          Update password
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[var(--color-text-secondary)]">
        <a
          href="/login"
          className="font-medium text-[var(--color-primary)] underline-offset-4 hover:text-[var(--color-primary-hover)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
        >
          Back to sign in
        </a>
      </p>
    </div>
  );
}

export default ChangePassword;
