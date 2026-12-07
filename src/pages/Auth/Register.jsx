import { Button, Input, useToast } from "@/components/ui";
import { useEffect } from "react";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import logo from "../../assets/image/png/logo.png";
import { registerValidationSchema } from "@/_helpers/ValidationSchema.js";
import { ReactIcons } from "@/utils/icons.js";
import { clearRegistrationStatus, registerUser } from "@/redux";
import { Link, useNavigate } from "react-router-dom";

const { User, Email, Phone, Password } = ReactIcons;

function Register() {
  const dispatch = useDispatch();
  const toast = useToast();
  const navigate = useNavigate();
  const { isLoading, isSuccess, error } = useSelector(
    (state) => state.auth,
  );

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      mobileNumber: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: registerValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        await dispatch(registerUser(values)).unwrap();
        resetForm();
        navigate("/login?registered=1");
      } catch {
        // The rejected thunk stores the API message and field errors in Redux.
      }
    },
  });

  const fieldProps = (name) => ({
    name,
    value: formik.values[name],
    onChange: (event) => {
      if (error || isSuccess) dispatch(clearRegistrationStatus());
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
    if (!hasKnownFieldErrors) dispatch(clearRegistrationStatus());
  }, [dispatch, error?.message, hasKnownFieldErrors, showGeneralError, toast]);

  const handleSubmit = (event) => {
    if (isLoading || formik.isSubmitting) {
      event.preventDefault();
      return;
    }

    formik.handleSubmit(event);
  };

  return (
    <div className="min-w-0 ">
      <header className="mb-7 space-y-2">
        <img
          src={logo}
          alt="Clothing Donation"
          className="mx-auto  h-28 w-36 object-contain md:h-28 md:w-52"
        />
        <h1 className="text-heading-2 text-center font-bold text-[var(--color-primary-dark)]">
          Create Your Account
        </h1>
        <p className=" text-center font-semibold text-small  text-[var(--color-text-secondary)]">
          Join our community and help make a difference
        </p>
      </header>

      <form
        className="grid grid-cols-1 min-w-0 gap-5"
        noValidate
        onSubmit={handleSubmit}
      >
        <Input
          id="register-full-name"
          {...fieldProps("fullName")}
          leftIcon={<User />}
          leftIconClassName="text-[var(--color-primary)]"
          autoComplete="name"
          placeholder="Full Name"
          maxLength={100}
          size="sm"
          rounded="md"
          required
          showLengthCount={false}
          inputClassName="text-small placeholder:text-[var(--color-text-secondary)]"
        />

        <Input
          id="register-email"
          {...fieldProps("email")}
          type="email"
          leftIcon={<Email />}
          leftIconClassName="text-[var(--color-primary)]"
          autoComplete="email"
          placeholder="Email Address"
          maxLength={254}
          size="sm"
          rounded="md"
          required
          showLengthCount={false}
          inputClassName="text-small placeholder:text-[var(--color-text-secondary)]"
        />

        <Input
          id="register-mobile"
          {...fieldProps("mobileNumber")}
          type="tel"
          leftIcon={<Phone />}
          leftIconClassName="text-[var(--color-primary)]"
          inputMode="tel"
          digitsOnly
          autoComplete="tel-national"
          placeholder="Mobile Number"
          maxLength={10}
          size="sm"
          rounded="md"
          required
          showLengthCount={false}
          inputClassName="text-small placeholder:text-[var(--color-text-secondary)]"
        />

        <Input
          id="register-password"
          {...fieldProps("password")}
          type="password"
          leftIcon={<Password />}
          leftIconClassName="text-[var(--color-primary)]"
          autoComplete="new-password"
          placeholder="Password"
          minLength={8}
          maxLength={18}
          size="sm"
          rounded="md"
          required
          showLengthCount={false}
          inputClassName="text-small placeholder:text-[var(--color-text-secondary)]"
        />

        <Input
          id="register-confirm-password"
          {...fieldProps("confirmPassword")}
          type="password"
          leftIcon={<Password />}
          leftIconClassName="text-[var(--color-primary)]"
          autoComplete="new-password"
          placeholder="Confirm Password"
          minLength={8}
          maxLength={18}
          size="sm"
          rounded="md"
          required
          showLengthCount={false}
          inputClassName="text-small placeholder:text-[var(--color-text-secondary)]"
        />

        <Button
          type="submit"
          size="lg"
          loading={isLoading || formik.isSubmitting}
          loadingText="Creating account..."
          disabled={formik.isSubmitting}
          className="w-full justify-center"
        >
          Create account
        </Button>
      </form>

      <p className="mt-6 break-words text-center text-sm text-[var(--color-text-secondary)]">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-medium text-[var(--color-primary)] underline-offset-4 hover:text-[var(--color-primary-hover)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

export default Register;
