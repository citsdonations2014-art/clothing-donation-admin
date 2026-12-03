import { Button, Input } from "@/components/ui";
import { useFormik } from "formik";
import { ReactIcons } from "@/utils/icons";
import { forgotPasswordValidationSchema } from "@/_helpers/ValidationSchema.js";
import logo from "../../assets/image/png/logo.png";
const { Email } = ReactIcons;

function ForgotPassword() {
  const formik = useFormik({
    initialValues: { email: "" },
    validationSchema: forgotPasswordValidationSchema,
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
        onSubmit={formik.handleSubmit}
      >
        <Input
          id="forgot-email"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email ? formik.errors.email : undefined}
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
        <Button type="submit" size="lg" className="w-full justify-center">
          Send reset link
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[var(--color-text-secondary)]">
        Remembered your password?{" "}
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

export default ForgotPassword;
