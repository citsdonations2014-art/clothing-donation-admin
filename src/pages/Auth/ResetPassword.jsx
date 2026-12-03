import { Button, Input } from "@/components/ui";
import { useFormik } from "formik";
import { ReactIcons } from "@/utils/icons.js";
import logo from "../../assets/image/png/logo.png";
import { resetPasswordValidationSchema } from "@/_helpers/ValidationSchema.js";
const { Password } = ReactIcons;

function ResetPassword() {
  const formik = useFormik({
    initialValues: { password: "", confirmPassword: "" },
    validationSchema: resetPasswordValidationSchema,
    onSubmit: (_values, { setSubmitting }) => {
      setSubmitting(false);
    },
  });

  return (
    <div className="min-w-0">
      <header className="mb-7 space-y-2">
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
        onSubmit={formik.handleSubmit}
      >
        <Input
          id="reset-password"
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.password ? formik.errors.password : undefined}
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
          size="lg"
          rounded="lg"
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

export default ResetPassword;
