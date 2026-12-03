import { forwardRef, useCallback, useId, useRef, useState } from "react";
import { FiEye, FiEyeOff, FiLoader, FiX } from "react-icons/fi";
import {
  cx,
  fieldWrapperStyles,
  inputElementStyles,
  inputStyles,
  sharedStyles,
} from "../../../utils/styles.js";
import { FormField } from "../../Forms/Form.jsx";

const inputTypes = new Set([
  "text",
  "email",
  "password",
  "number",
  "tel",
  "search",
  "url",
]);

const typeAliases = {
  phone: "tel",
  price: "number",
  percentage: "number",
};

const choiceTypes = new Set(["checkbox", "switch", "toggle", "radio"]);
const lengthLimitedTypes = new Set([
  "text",
  "email",
  "password",
  "tel",
  "search",
  "url",
  "textarea",
]);

const normalizeOptions = (options = []) =>
  options.map((option) =>
    option !== null && typeof option === "object"
      ? option
      : { label: String(option), value: option },
  );

const optionValue = (value) =>
  value !== null && typeof value === "object" ? value.value : value;

const cxDescribedBy = (...values) =>
  [
    ...new Set(values.flatMap((value) => (value ? value.split(/\s+/) : []))),
  ].join(" ");

const Input = forwardRef(function Input(
  {
    id,
    name,
    leftIconClassName,
    label,
    labelName,
    type = "text",
    value,
    defaultValue,
    checked,
    defaultChecked,
    checkboxValue = "on",
    placeholder,
    size = "md",
    variant = "outlined",
    rounded = "md",
    error: errorProp,
    errorMessage,
    hasError = false,
    success = false,
    warning = false,
    helperText,
    required = false,
    disabled = false,
    disable,
    readOnly = false,
    loading = false,
    fullWidth = true,
    leftIcon,
    rightIcon,
    icon,
    prefix,
    suffix,
    clearable = false,
    isClearable = false,
    onClear,
    showPasswordToggle = true,
    isPasswordVisible,
    onPasswordVisibilityChange,
    togglePasswordVisibility,
    maxLength,
    showLengthCount = true,
    enforceMaxLength = true,
    digitsOnly = false,
    minLength,
    min,
    max,
    step,
    rows = 4,
    options = [],
    className,
    inputClassName,
    wrapperClassName,
    inputRef: suppliedInputRef,
    onChange,
    onBlur,
    onFocus,
    "aria-describedby": externalDescribedBy,
    "aria-invalid": externalInvalid,
    "aria-errormessage": externalErrorMessage,
    children,
    ...nativeProps
  },
  forwardedRef,
) {
  const generatedId = useId();
  const inputId =
    id ?? name ?? `admin-input-${generatedId.replaceAll(":", "")}`;
  const innerRef = useRef(null);
  const isTextarea = type === "textarea";
  const isCheckbox =
    type === "checkbox" || type === "switch" || type === "toggle";
  const isRadio = type === "radio";
  const resolvedType = typeAliases[type] ?? type;
  const inputType = inputTypes.has(resolvedType) ? resolvedType : "text";
  const fieldLabel = labelName ?? label;
  const errorContent = errorProp ?? errorMessage;
  const invalid = Boolean(
    errorContent ||
    hasError ||
    externalInvalid === true ||
    externalInvalid === "true",
  );
  const status = invalid
    ? "error"
    : warning
      ? "warning"
      : success
        ? "success"
        : undefined;
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const currentValue = value !== undefined ? value : internalValue;
  const currentLength = String(currentValue ?? "").length;
  const [internalPasswordVisible, setInternalPasswordVisible] = useState(false);
  const passwordVisible = isPasswordVisible ?? internalPasswordVisible;
  const effectiveDisabled = disabled || Boolean(disable) || loading;
  const showClearButton =
    (clearable || isClearable) &&
    !choiceTypes.has(type) &&
    currentLength > 0 &&
    !effectiveDisabled &&
    !readOnly;
  const normalizedOptions = normalizeOptions(options);
  const setInputRef = useCallback(
    (element) => {
      innerRef.current = element;
      for (const ref of [forwardedRef, suppliedInputRef]) {
        if (typeof ref === "function") ref(element);
        else if (ref) ref.current = element;
      }
    },
    [forwardedRef, suppliedInputRef],
  );

  const handleChange = (event) => {
    const target = event.currentTarget;

    if (digitsOnly && target.type !== "checkbox") {
      const sanitizedValue = target.value.replace(/\D/g, "");

      if (target.value !== sanitizedValue) {
        target.value = sanitizedValue;
      }
    }

    const nextValue =
      target.type === "checkbox" ? target.checked : target.value;

    if (value === undefined) setInternalValue(nextValue);

    onChange?.(event);
  };

  const clearInput = () => {
    const element = innerRef.current;
    const view = element?.ownerDocument?.defaultView;
    if (!element || !view || effectiveDisabled || readOnly) return;

    const prototype =
      element.tagName === "TEXTAREA"
        ? view.HTMLTextAreaElement.prototype
        : view.HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(prototype, "value")?.set;
    setter?.call(element, "");
    element.dispatchEvent(new view.Event("input", { bubbles: true }));
    element.focus();
    onClear?.();
  };

  const togglePassword = () => {
    const nextValue = !passwordVisible;
    if (isPasswordVisible === undefined) setInternalPasswordVisible(nextValue);
    onPasswordVisibilityChange?.(nextValue);
    togglePasswordVisibility?.(nextValue);
  };

  const useLengthLimit =
    enforceMaxLength && maxLength != null && lengthLimitedTypes.has(type);
  const fieldMaxLength =
    showLengthCount && useLengthLimit ? maxLength : undefined;
  const derivedMin = type === "percentage" ? (min ?? 0) : min;
  const derivedMax = type === "percentage" ? (max ?? 100) : max;
  const derivedStep = type === "price" ? (step ?? "0.01") : step;

  return (
    <FormField
      id={inputId}
      label={fieldLabel}
      required={required}
      helperText={helperText}
      error={typeof errorContent === "boolean" ? undefined : errorContent}
      disabled={effectiveDisabled}
      size={size}
      className={cx("min-w-0", wrapperClassName)}
      maxLength={fieldMaxLength}
      currentLength={currentLength}
    >
      {({ id: controlId, describedBy: fieldDescribedBy, errorId }) => {
        const commonProps = {
          ...nativeProps,
          id: controlId,
          name,
          required,
          disabled: effectiveDisabled || undefined,
          "aria-invalid": invalid || undefined,
          "aria-errormessage": errorId ?? externalErrorMessage,
          "aria-describedby":
            cxDescribedBy(fieldDescribedBy, externalDescribedBy) || undefined,
          onChange: handleChange,
          onBlur,
          onFocus,
        };
        const nativeControlClass = cx(
          inputElementStyles.base,
          inputElementStyles.size[size] ?? inputElementStyles.size.md,
          className,
          inputClassName,
        );
        let control;

        if (isTextarea) {
          control = (
            <textarea
              {...commonProps}
              ref={setInputRef}
              value={value}
              defaultValue={value === undefined ? defaultValue : undefined}
              placeholder={placeholder}
              rows={rows}
              maxLength={useLengthLimit ? maxLength : undefined}
              minLength={minLength}
              readOnly={readOnly}
              className={cx(nativeControlClass, "min-h-24 resize-y py-2")}
            />
          );
        } else if (isCheckbox) {
          control = (
            <div className="inline-flex items-start gap-3">
              <input
                {...commonProps}
                ref={setInputRef}
                type="checkbox"
                value={checkboxValue}
                checked={
                  checked ?? (value !== undefined ? Boolean(value) : undefined)
                }
                defaultChecked={
                  checked === undefined && value === undefined
                    ? (defaultChecked ?? Boolean(defaultValue))
                    : undefined
                }
                className={
                  type === "switch" || type === "toggle"
                    ? "peer sr-only"
                    : "mt-0.5 size-4 shrink-0 rounded border-[var(--border)] accent-[var(--focus)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] disabled:cursor-not-allowed"
                }
              />
              {(type === "switch" || type === "toggle") && (
                <span
                  aria-hidden="true"
                  className="relative mt-0.5 h-6 w-11 shrink-0 cursor-pointer rounded-full bg-gray-300 transition-colors duration-200 after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow-sm after:transition-transform after:duration-200 peer-checked:bg-[var(--focus)] peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--focus)] peer-focus-visible:ring-offset-2 peer-disabled:cursor-not-allowed peer-disabled:opacity-60"
                />
              )}
              {children && (
                <span className="font-poppins text-[var(--color-text)]">
                  {children}
                </span>
              )}
            </div>
          );
        } else if (isRadio) {
          control = (
            <div
              className="flex flex-wrap gap-4"
              role="radiogroup"
              aria-labelledby={`${controlId}-label`}
              aria-describedby={commonProps["aria-describedby"]}
              aria-invalid={invalid || undefined}
            >
              {normalizedOptions.map((option, index) => {
                const optionId =
                  index === 0 ? controlId : `${controlId}-${index}`;
                return (
                  <label
                    key={option.value ?? index}
                    htmlFor={optionId}
                    className="inline-flex items-center gap-2 font-poppins text-[var(--color-text)]"
                  >
                    <input
                      {...commonProps}
                      id={optionId}
                      type="radio"
                      value={String(option.value ?? "")}
                      checked={
                        String(optionValue(currentValue) ?? "") ===
                        String(option.value ?? "")
                      }
                      disabled={effectiveDisabled || option.disabled}
                      className="size-4 accent-[var(--focus)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
                    />
                    {option.label ?? option.value}
                  </label>
                );
              })}
            </div>
          );
        } else {
          control = (
            <input
              {...commonProps}
              ref={setInputRef}
              type={
                inputType === "password"
                  ? passwordVisible
                    ? "text"
                    : "password"
                  : inputType
              }
              value={value}
              defaultValue={value === undefined ? defaultValue : undefined}
              placeholder={placeholder}
              readOnly={readOnly}
              min={derivedMin}
              max={derivedMax}
              step={derivedStep}
              maxLength={useLengthLimit ? maxLength : undefined}
              minLength={minLength}
              className={nativeControlClass}
            />
          );
        }

        if (choiceTypes.has(type)) {
          return (
            <div
              data-state={status}
              aria-busy={loading || undefined}
              className={cx(
                "w-full",
                status && fieldWrapperStyles.status[status],
                effectiveDisabled && "opacity-70",
              )}
            >
              {control}
              {loading && (
                <span
                  role="status"
                  className="ml-2 text-[var(--color-text-secondary)]"
                >
                  <FiLoader
                    className="inline animate-spin"
                    aria-hidden="true"
                  />
                  <span className="sr-only">Loading</span>
                </span>
              )}
            </div>
          );
        }

        return (
          <div
            data-state={status}
            aria-busy={loading || undefined}
            className={cx(
              fullWidth && "w-full",
              fieldWrapperStyles.base,
              isTextarea && "items-stretch",
              fieldWrapperStyles.variant[variant] ??
                fieldWrapperStyles.variant.outlined,
              fieldWrapperStyles.size[size] ?? fieldWrapperStyles.size.md,
              sharedStyles.borderRadius[rounded] ??
                sharedStyles.borderRadius.md,
              status && fieldWrapperStyles.status[status],
              effectiveDisabled &&
                "cursor-not-allowed bg-[var(--disabled-bg)] opacity-70",
            )}
          >
            {(leftIcon || icon || prefix) && (
              <span className={inputStyles.icon} aria-hidden="true">
                {(leftIcon || icon) && (
                  <span className={`inline-flex ${leftIconClassName}`}>
                    {leftIcon || icon}
                  </span>
                )}
                {prefix && (
                  <span className={inputStyles.content}>{prefix}</span>
                )}
              </span>
            )}

            {control}
            {suffix && (
              <span className={inputStyles.content} aria-hidden="true">
                {suffix}
              </span>
            )}
            {rightIcon && (
              <span className={inputStyles.icon} aria-hidden="true">
                {rightIcon}
              </span>
            )}
            {loading && (
              <span role="status" className={inputStyles.icon}>
                <FiLoader className="animate-spin" aria-hidden="true" />
                <span className="sr-only">Loading</span>
              </span>
            )}
            {showClearButton && (
              <button
                type="button"
                className={inputStyles.action}
                aria-label={`Clear ${fieldLabel || name || "input"}`}
                onClick={clearInput}
              >
                <FiX aria-hidden="true" />
              </button>
            )}
            {inputType === "password" && showPasswordToggle && !loading && (
              <button
                type="button"
                className={inputStyles.action}
                aria-label={passwordVisible ? "Hide password" : "Show password"}
                aria-pressed={passwordVisible}
                onClick={togglePassword}
              >
                {passwordVisible ? (
                  <FiEyeOff aria-hidden="true" />
                ) : (
                  <FiEye aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        );
      }}
    </FormField>
  );
});

export default Input;
