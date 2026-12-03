import { Button, Input } from "@/components/ui";
import { useFormik } from "formik";
import { ReactIcons } from "@/utils/icons.js";
import { loginValidationSchema } from "@/_helpers/ValidationSchema.js";
import logo from "../../assets/image/png/logo.png";

const { Email, Password } = ReactIcons;

function Login() {
  const formik = useFormik({
    initialValues: { identifier: "", password: "" },
    validationSchema: loginValidationSchema,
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
          className="mx-auto  h-32 w-48 object-contain md:h-40 md:w-60"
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
        onSubmit={formik.handleSubmit}
      >
        <Input
          id="login-identifier"
          {...fieldProps("identifier")}
          autoComplete="username"
          placeholder="Email or mobile number"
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
          required
          showLengthCount={false}
          inputClassName="text-small placeholder:text-[var(--color-text-secondary)]"
        />

        <div className="-mt-1 flex justify-end">
          <a
            href="/forgot-password"
            className="text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:text-[var(--color-primary-hover)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
          >
            Forgot password?
          </a>
        </div>

        <Button type="submit" size="lg" className="w-full justify-center">
          Sign in
        </Button>
      </form>

      <p className="mt-6 break-words text-center text-sm text-[var(--color-text-secondary)]">
        Don&apos;t have an account?{" "}
        <a
          href="/register"
          className="font-medium text-[var(--color-primary)] underline-offset-4 hover:text-[var(--color-primary-hover)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
        >
          Create one
        </a>
      </p>
    </div>
  );
}

export default Login;
