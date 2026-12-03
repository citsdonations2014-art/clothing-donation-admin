import {
  Children,
  Fragment,
  cloneElement,
  isValidElement,
  useId,
} from "react";
import { cx } from "../../utils/styles.js";

const labelSizes = {
  sm: "mb-1",
  md: "mb-1.5",
  lg: "mb-2",
};

const hasContent = (content) =>
  content !== null &&
  content !== undefined &&
  content !== false &&
  content !== true &&
  content !== "";

const isControlElement = (element) => {
  if (!isValidElement(element) || element.type === Fragment) return false;
  return typeof element.type !== "string"
    ? true
    : ["input", "select", "textarea"].includes(element.type);
};

const mergeDescribedBy = (...values) =>
  [...new Set(values.flatMap((value) => (value ? value.split(/\s+/) : [])))].join(
    " ",
  );

export function FormLabel({
  htmlFor,
  children,
  required = false,
  optional = false,
  disabled = false,
  size = "md",
  className,
  ...labelProps
}) {
  return (
    <label
      {...labelProps}
      htmlFor={htmlFor}
      aria-disabled={disabled || undefined}
      className={cx(
        "inline-flex items-center gap-1 font-poppins font-medium",
        labelSizes[size] ?? labelSizes.md,
        disabled
          ? "cursor-not-allowed text-[var(--color-text-secondary)]"
          : "text-[var(--color-text)]",
        className,
      )}
    >
      {children}
      {required && (
        <>
          <span aria-hidden="true" className="text-[var(--error)]">
            *
          </span>
          <span className="sr-only">(required)</span>
        </>
      )}
      {!required && optional && (
        <span className="ml-1 font-normal text-[var(--color-text-secondary)]">
          (optional)
        </span>
      )}
    </label>
  );
}

export function FormError({ id, children, visible = true, className }) {
  if (!visible || !hasContent(children)) return null;

  return (
    <p
      id={id}
      aria-live="polite"
      aria-atomic="true"
      className={cx(
        "mt-1.5 font-poppins text-[var(--error)]",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function FormHelperText({
  id,
  children,
  disabled = false,
  className,
}) {
  if (!hasContent(children)) return null;

  return (
    <p
      id={id}
      className={cx(
        "mt-1.5 font-poppins",
        disabled
          ? "text-[var(--color-text-secondary)] opacity-60"
          : "text-[var(--color-text-secondary)]",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function FormField({
  id,
  label,
  required = false,
  optional = false,
  helperText,
  error,
  disabled = false,
  size = "md",
  className,
  maxLength,
  currentLength = 0,
  children,
}) {
  const generatedId = useId();
  const firstControl =
    typeof children === "function"
      ? undefined
      : Children.toArray(children).find(isControlElement);
  const controlId =
    id ?? firstControl?.props?.id ?? `form-field-${generatedId.replaceAll(":", "")}`;
  const helperId = `${controlId}-helper`;
  const errorId = `${controlId}-error`;
  const countId = `${controlId}-count`;
  const hasHelper = hasContent(helperText);
  const hasError = hasContent(error);
  const describedBy = [
    hasHelper && helperId,
    hasError && errorId,
    maxLength != null && countId,
  ]
    .filter(Boolean)
    .join(" ");

  let control;
  if (typeof children === "function") {
    control = children({
      id: controlId,
      helperId: hasHelper ? helperId : undefined,
      errorId: hasError ? errorId : undefined,
      countId: maxLength != null ? countId : undefined,
      describedBy: describedBy || undefined,
    });
  } else {
    let controlIndex = 0;
    control = Children.map(children, (child) => {
      if (!isControlElement(child)) return child;

      const childDescription = mergeDescribedBy(
        child.props["aria-describedby"],
        describedBy,
      );
      const props = {
        id: controlIndex === 0 ? controlId : child.props.id,
        "aria-describedby": childDescription || undefined,
        "aria-invalid": hasError ? true : child.props["aria-invalid"],
        "aria-errormessage": hasError
          ? errorId
          : child.props["aria-errormessage"],
        disabled: disabled || child.props.disabled || undefined,
        required: required || child.props.required || undefined,
      };
      controlIndex += 1;
      return cloneElement(child, props);
    });
  }

  return (
    <div className={cx("w-full", className)}>
      {hasContent(label) && (
        <FormLabel
          id={`${controlId}-label`}
          htmlFor={controlId}
          required={required}
          optional={optional}
          disabled={disabled}
          size={size}
        >
          {label}
        </FormLabel>
      )}

      {control}

      {(hasHelper || hasError || maxLength != null) && (
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {hasHelper && (
              <FormHelperText id={helperId} disabled={disabled}>
                {helperText}
              </FormHelperText>
            )}
            {hasError && <FormError id={errorId}>{error}</FormError>}
          </div>
          {maxLength != null && (
            <span
              id={countId}
              className="mt-1.5 shrink-0 font-poppins text-[var(--color-text-secondary)]"
            >
              {currentLength}/{maxLength}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
