import { useFormik } from "formik";
import { FiMail, FiPhone, FiUser } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { registerValidationSchema } from "@/_helpers/ValidationSchema.js";
import { normalizeMobileNumber } from "@/_helpers/Validations/Validation.js";
import { Button, Input, TransparentButton, useToast } from "@/components/ui";
import { updateProfileUser } from "@/redux";

const profileSchema = registerValidationSchema.pick([
  "fullName",
  "mobileNumber",
]);
const profileWithoutPhoneSchema = profileSchema.shape({
  mobileNumber: profileSchema.fields.mobileNumber.optional(),
});

export default function EditProfile({ user, headingId, onClose }) {
  const dispatch = useDispatch();
  const toast = useToast();

  const formik = useFormik({
    initialValues: {
      fullName: user.fullName ?? "",
      mobileNumber: user.mobileNumber ?? "",
    },
    validationSchema: user.mobileNumber
      ? profileSchema
      : profileWithoutPhoneSchema,
    onSubmit: async (values, { setErrors, setStatus }) => {
      const fullName = values.fullName.trim().replace(/\s+/g, " ");
      const mobileNumber = normalizeMobileNumber(values.mobileNumber);
      const updates = {};
      if (fullName !== user.fullName) updates.fullName = fullName;
      if (mobileNumber !== (user.mobileNumber ?? ""))
        updates.mobileNumber = mobileNumber;

      if (!Object.keys(updates).length) {
        onClose();
        return;
      }

      setStatus(undefined);
      try {
        const response = await dispatch(updateProfileUser(updates)).unwrap();
        toast.success(response.message);
        onClose();
      } catch (error) {
        const { fullName: nameError, mobileNumber: phoneError } =
          error?.fieldErrors ?? {};
        if (nameError || phoneError) {
          setErrors({ fullName: nameError, mobileNumber: phoneError });
        } else {
          setStatus(
            error?.message || "Unable to save your profile. Please try again.",
          );
        }
      }
    },
  });

  const fieldProps = (name) => ({
    name,
    value: formik.values[name],
    onChange: formik.handleChange,
    onBlur: formik.handleBlur,
    error: formik.touched[name] ? formik.errors[name] : undefined,
    disabled: formik.isSubmitting,
    inputClassName: "text-small",
  });

  return (
    <>
      <h2
        id={headingId}
        className="mb-5 pe-8 text-heading-3 font-semibold text-[var(--color-primary-dark)]"
      >
        Edit Profile
      </h2>
      <form
        className="grid min-w-0 gap-4"
        noValidate
        onSubmit={formik.handleSubmit}
      >
        <Input
          {...fieldProps("fullName")}
          id="profile-edit-name"
          placeholder="Full Name"
          size="sm"
          rounded="md"
          autoComplete="name"
          leftIcon={<FiUser />}
          required
        />
        <Input
          id="profile-edit-email"
          size="sm"
          rounded="md"
          placeholder="Email Address"
          type="email"
          value={user.email ?? ""}
          leftIcon={<FiMail />}
          variant="filled"
          inputClassName="text-small"
          readOnly
        />
        <Input
          {...fieldProps("mobileNumber")}
          id="profile-edit-phone"
          placeholder="Phone Number"
          type="tel"
          size="sm"
          rounded="md"
          autoComplete="tel"
          leftIcon={<FiPhone />}
          required={Boolean(user.mobileNumber)}
        />
        {formik.status && (
          <p className="text-small text-[var(--error)]" role="alert">
            {formik.status}
          </p>
        )}
        <div className="flex flex-wrap justify-end gap-2.5">
          <TransparentButton disabled={formik.isSubmitting} onClick={onClose}>
            Cancel
          </TransparentButton>
          <Button
            type="submit"
            disabled={!formik.dirty}
            loading={formik.isSubmitting}
            loadingText="Saving…"
          >
            Save Changes
          </Button>
        </div>
      </form>
    </>
  );
}
