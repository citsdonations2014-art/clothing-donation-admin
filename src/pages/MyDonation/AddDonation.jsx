import { useFormik } from "formik";
import { useEffect, useId, useRef, useState } from "react";
import { FiPlus } from "react-icons/fi";
import {
  INDIAN_MOBILE_REGEX,
  normalizeMobileNumber,
} from "@/_helpers/Validations/Validation.js";
import ImageUpload from "@/components/ImageUpload/ImageUpload.jsx";
import PopupOverlay from "@/components/Popup/PopupOverlay.jsx";
import {
  Button,
  DatePicker,
  Dropdown,
  Input,
  TransparentButton,
  useToast,
} from "@/components/ui";
import { inputElementStyles } from "@/utils/styles.js";
import {
  getPickupServiceAreas,
  submitDonation,
} from "./dataFromApi/donations.js";

const categories = { men: "Men", women: "Women", kids: "Kids", mixed: "Mixed" };
const pickupCalendar = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const initialValues = {
  serviceAreaId: "",
  locality: "",
  pinCode: "",
  pickupAddress: "",
  preferredPickupDate: "",
  categories: [],
  estimatedQuantity: "",
  estimatedWeightKg: "",
  mobileNumber: "",
  photos: [],
};

export default function AddDonation({ user, onCreated }) {
  const dialogId = useId();
  const headingId = `${dialogId}-heading`;
  const categoryErrorId = `${dialogId}-categories-error`;
  const [isOpen, setOpen] = useState(false);
  const [areaResult, setAreaResult] = useState(null);
  const [areaAttempt, setAreaAttempt] = useState(0);
  const pendingSubmission = useRef(null);
  const activeRequest = useRef(null);
  const toast = useToast();

  useEffect(() => {
    if (!isOpen) return;
    const controller = new AbortController();
    const { signal } = controller;
    getPickupServiceAreas({ signal })
      .then((areas) => {
        if (!signal.aborted) setAreaResult({ areas });
      })
      .catch(() => {
        if (!signal.aborted)
          setAreaResult({ error: "Unable to load pickup areas." });
      });
    return () => controller.abort();
  }, [isOpen, areaAttempt]);

  useEffect(() => () => activeRequest.current?.abort(), []);

  const formik = useFormik({
    initialValues,
    validate(values) {
      const errors = {};
      if (!values.serviceAreaId) errors.serviceAreaId = "Select a pickup city.";
      if (!values.locality.trim())
        errors.locality = "Enter or select a locality.";
      if (!/^[1-9]\d{5}$/.test(values.pinCode))
        errors.pinCode = "Enter a valid six-digit PIN code.";
      if (!values.pickupAddress.trim())
        errors.pickupAddress = "Enter the pickup address.";
      if (!values.preferredPickupDate)
        errors.preferredPickupDate = "Select a pickup date.";
      if (!values.categories.length)
        errors.categories = "Select at least one category.";
      if (values.estimatedQuantity === "" && values.estimatedWeightKg === "") {
        errors.estimatedQuantity =
          "Enter an item count or an estimated weight.";
      }
      if (
        values.estimatedWeightKg !== "" &&
        !(Number(values.estimatedWeightKg) > 0)
      ) {
        errors.estimatedWeightKg = "Enter a positive weight.";
      }
      if (
        !user.mobileNumber &&
        !INDIAN_MOBILE_REGEX.test(normalizeMobileNumber(values.mobileNumber))
      ) {
        errors.mobileNumber = "Enter a valid Indian mobile number.";
      }
      return errors;
    },
    async onSubmit(values, { setErrors, setStatus }) {
      const payload = {
        serviceAreaId: values.serviceAreaId,
        locality: values.locality.trim(),
        pinCode: values.pinCode,
        pickupAddress: values.pickupAddress.trim(),
        preferredPickupDate: values.preferredPickupDate,
        categories: Object.keys(categories).filter((key) =>
          values.categories.includes(key),
        ),
        ...(values.estimatedQuantity !== "" && {
          estimatedQuantity: Number(values.estimatedQuantity),
        }),
        ...(values.estimatedWeightKg !== "" && {
          estimatedWeightKg: Number(values.estimatedWeightKg),
        }),
        ...(!user.mobileNumber && {
          mobileNumber: normalizeMobileNumber(values.mobileNumber),
        }),
      };
      const signature = JSON.stringify(payload);
      const controller = new AbortController();
      const { signal } = controller;
      activeRequest.current = controller;
      setStatus(undefined);

      try {
        // The same request ID lets the API recover a submission after a timeout.
        const pending = pendingSubmission.current;
        const samePhotos = pending?.photos.length === values.photos.length &&
          values.photos.every((photo, index) => photo === pending.photos[index]);
        if (pending?.signature !== signature || !samePhotos) {
          pendingSubmission.current = { signature, photos: values.photos, id: crypto.randomUUID() };
        }
        const donation = await submitDonation(
          { ...payload, clientRequestId: pendingSubmission.current.id },
          { userId: user.id, signal, photos: values.photos },
        );
        if (signal.aborted) return;
        pendingSubmission.current = null;
        setOpen(false);
        onCreated();
        toast.success(`Donation ${donation.reference} submitted.`);
      } catch (error) {
        if (signal.aborted) return;
        const response = error?.response?.data;
        if (Array.isArray(response?.errors)) {
          setErrors(
            Object.fromEntries(
              response.errors.map(({ field, message }) => [field, message]),
            ),
          );
        }
        setStatus(
          response?.message ||
            error?.message ||
            "Unable to submit the donation.",
        );
      } finally {
        if (activeRequest.current === controller) activeRequest.current = null;
      }
    },
  });

  const areas = areaResult?.areas ?? [];
  const loadingAreas = !areaResult;
  const noPickupAreas = Boolean(areaResult?.areas && areas.length === 0);
  const fieldsDisabled = formik.isSubmitting || areas.length === 0;
  const cityPlaceholder = loadingAreas
    ? "Loading pickup areas…"
    : noPickupAreas
      ? "No pickup areas available"
      : "Select your city";
  const selectedArea = areas.find(
    ({ id }) => id === formik.values.serviceAreaId,
  );
  const errorFor = (name) => formik.touched[name] && formik.errors[name];
  const change = (name, value) => formik.setFieldValue(name, value ?? "");
  const fieldProps = (name) => ({
    name,
    value: formik.values[name],
    error: errorFor(name),
    disabled: fieldsDisabled,
  });
  const inputProps = (name) => ({
    ...fieldProps(name),
    onChange: formik.handleChange,
    onBlur: formik.handleBlur,
  });
  const selectProps = (name) => ({
    ...fieldProps(name),
    onChange: (option) => change(name, option?.value),
  });

  const open = (event) => {
    event.currentTarget.focus();
    formik.resetForm();
    setAreaResult(null);
    setOpen(true);
  };
  const close = () => setOpen(false);

  return (
    <>
      <TransparentButton
        aria-controls={dialogId}
        aria-haspopup="dialog"
        className="shrink-0"
        icon={<FiPlus aria-hidden="true" />}
        onClick={open}
      >
        Add Donation
      </TransparentButton>
      <PopupOverlay
        id={dialogId}
        headingId={headingId}
        isOpen={isOpen}
        onClose={close}
        closeDisabled={formik.isSubmitting}
        closeLabel="Close add donation"
        maxWidthClassName="max-w-2xl"
        className="motion-safe:animate-popup-enter"
      >
        <h2
          id={headingId}
          className="mb-5 pe-8 text-heading-3 font-semibold text-[var(--color-primary-dark)]"
        >
          Add Donation
        </h2>
        <form className="grid min-w-0 gap-4" onSubmit={formik.handleSubmit}>
          <p role="status" className="sr-only">
            {(loadingAreas || noPickupAreas) && cityPlaceholder}
          </p>
          <Dropdown
            {...fieldProps("serviceAreaId")}
            label="Pickup city"
            placeholder={cityPlaceholder}
            isLoading={loadingAreas}
            options={areas.map(({ id, city }) => ({ value: id, label: city }))}
            required
            onChange={(option) =>
              formik.setValues((values) => ({
                ...values,
                serviceAreaId: option?.value ?? "",
                locality: "",
                pinCode: "",
              }))
            }
          />
          {areaResult?.error && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-small text-[var(--error)]" role="alert">
                {areaResult.error}
              </p>
              <TransparentButton
                size="sm"
                onClick={() => {
                  setAreaResult(null);
                  setAreaAttempt((attempt) => attempt + 1);
                }}
              >
                Retry
              </TransparentButton>
            </div>
          )}
          <div className="grid gap-3 min-[400px]:grid-cols-2">
            {selectedArea?.localities?.length ? (
              <Dropdown
                {...selectProps("locality")}
                label="Locality"
                size="sm"
                rounded="md"
                options={selectedArea.localities}
                required
              />
            ) : (
              <Input
                {...inputProps("locality")}
                label="Locality"
                size="sm"
                rounded="md"
                inputClassName={inputElementStyles.compactField}
                maxLength={100}
                showLengthCount={false}
                required
              />
            )}
            {selectedArea?.pinCodes?.length ? (
              <Dropdown
                {...selectProps("pinCode")}
                label="PIN code"
                size="sm"
                rounded="md"
                options={selectedArea.pinCodes}
                required
              />
            ) : (
              <Input
                {...inputProps("pinCode")}
                label="PIN code"
                size="sm"
                rounded="md"
                inputClassName={inputElementStyles.compactField}
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={6}
                showLengthCount={false}
                digitsOnly
                required
              />
            )}
          </div>
          <Input
            {...inputProps("pickupAddress")}
            label="Pickup address"
            type="textarea"
            rows={2}
            size="sm"
            rounded="md"
            autoComplete="street-address"
            maxLength={500}
            showLengthCount={false}
            required
          />
          {!user.mobileNumber && (
            <Input
              {...inputProps("mobileNumber")}
              label="Pickup contact number"
              type="tel"
              size="sm"
              rounded="md"
              autoComplete="tel"
              required
            />
          )}
          <DatePicker
            {...fieldProps("preferredPickupDate")}
            label="Preferred pickup date"
            minDate={pickupCalendar.format(new Date())}
            required
            onChange={(value) => change("preferredPickupDate", value)}
          />
          <fieldset
            disabled={fieldsDisabled}
            aria-describedby={
              errorFor("categories") ? categoryErrorId : undefined
            }
          >
            <legend className="mt-4 text-small font-medium">
              Clothing categories
            </legend>
            <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2">
              {Object.entries(categories).map(([value, label]) => {
                const id = `${dialogId}-category-${value}`;
                return (
                  <Input
                    key={value}
                    id={id}
                    type="checkbox"
                    name="categories"
                    checkboxValue={value}
                    checked={formik.values.categories.includes(value)}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    wrapperClassName="w-fit! text-small"
                  >
                    <label htmlFor={id}>{label}</label>
                  </Input>
                );
              })}
            </div>
            {errorFor("categories") && (
              <p
                id={categoryErrorId}
                className="mt-1 text-extra-small text-[var(--error)]"
              >
                {errorFor("categories")}
              </p>
            )}
          </fieldset>
          <div className="grid gap-3 min-[200px]:grid-cols-2">
            <Input
              {...inputProps("estimatedQuantity")}
              label="Item count"
              type="number"
              min={1}
              step={1}
              size="sm"
              rounded="md"
              inputClassName={inputElementStyles.compactField}
            />
            <Input
              {...inputProps("estimatedWeightKg")}
              label="Estimated weight (kg)"
              type="number"
              min={0}
              size="sm"
              rounded="md"
              inputClassName={inputElementStyles.compactField}
            />
          </div>
          <ImageUpload
            label="Donation photos (optional)"
            files={formik.values.photos}
            onChange={(photos) => change("photos", photos)}
            error={errorFor("photos")}
            disabled={fieldsDisabled}
          />
          {formik.status && (
            <p className="text-small text-[var(--error)]" role="alert">
              {formik.status}
            </p>
          )}
          <div className="flex flex-wrap justify-end gap-2.5">
            <TransparentButton disabled={formik.isSubmitting} onClick={close}>
              Cancel
            </TransparentButton>
            <Button
              type="submit"
              loading={formik.isSubmitting}
              loadingText="Submitting…"
              disabled={areas.length === 0}
            >
              Submit donation
            </Button>
          </div>
        </form>
      </PopupOverlay>
    </>
  );
}
