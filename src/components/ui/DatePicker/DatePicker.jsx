import { useId, useState } from "react";
import { FiCalendar, FiX } from "react-icons/fi";
import { FormField } from "../../forms/Form.jsx";
import DateRangeModal from "./DateRangeModal.jsx";
import {
  dateToKey,
  formatDateLabel,
  parseDateValue,
} from "./dateUtils.js";
import {
  cx,
  datePickerStyles,
  fieldWrapperStyles,
  sharedStyles,
} from "../../../utils/styles.js";

const normalizeRangeValue = (value) => {
  let range;
  if (Array.isArray(value)) {
    range = { startDate: value[0] ?? null, endDate: value[1] ?? null };
  } else if (value && typeof value === "object" && !(value instanceof Date)) {
    range = {
      startDate: value.startDate ?? value.start ?? null,
      endDate: value.endDate ?? value.end ?? null,
    };
  } else {
    return { startDate: value ?? null, endDate: null };
  }

  const start = parseDateValue(range.startDate);
  const end = parseDateValue(range.endDate);
  if (start && end && dateToKey(start) > dateToKey(end)) {
    return { startDate: range.endDate, endDate: range.startDate };
  }
  return range;
};

const formatDateTimeLabel = (value, date) => {
  if (!date) return "";
  const time =
    typeof value === "string" && value.includes("T")
      ? value.slice(value.indexOf("T") + 1, value.indexOf("T") + 6)
      : value instanceof Date
        ? `${String(value.getHours()).padStart(2, "0")}:${String(value.getMinutes()).padStart(2, "0")}`
        : "";
  return time ? `${formatDateLabel(date)}, ${time}` : formatDateLabel(date);
};

function DatePicker({
  id,
  name,
  label,
  type = "date",
  selectionMode = "single",
  value,
  defaultValue,
  onChange,
  onBlur,
  onFocus,
  placeholder,
  required = false,
  optional = false,
  disabled = false,
  error,
  helperText,
  success = false,
  isClearable = false,
  minDate,
  maxDate,
  disabledDates = [],
  title,
  subtitle,
  size = "sm",
  rounded = "md",
  fullWidth = true,
  className,
  wrapperClassName,
  "aria-describedby": externalDescribedBy,
  "aria-invalid": externalInvalid,
  "aria-errormessage": externalErrorMessage,
}) {
  const generatedId = useId();
  const controlFallbackId =
    id ?? name ?? `date-picker-${generatedId.replaceAll(":", "")}`;
  const isRange = type === "date" && selectionMode === "range";
  const [internalValue, setInternalValue] = useState(defaultValue ?? null);
  const currentValue = value !== undefined ? value : internalValue;
  const [isOpen, setIsOpen] = useState(false);

  const rangeValue = normalizeRangeValue(currentValue);
  const startDate = parseDateValue(rangeValue.startDate);
  const endDate = isRange ? parseDateValue(rangeValue.endDate) : null;
  const hasSelection = isRange
    ? Boolean(startDate || endDate)
    : Boolean(startDate);
  const displayValue = isRange
    ? startDate && endDate
      ? `${formatDateLabel(startDate)} – ${formatDateLabel(endDate)}`
      : startDate
        ? `${formatDateLabel(startDate)} – Select end date`
        : ""
    : type === "datetime-local"
      ? formatDateTimeLabel(currentValue, startDate)
      : startDate
        ? formatDateLabel(startDate)
        : "";

  const status =
    error || externalInvalid === true || externalInvalid === "true"
      ? "error"
      : success
        ? "success"
        : undefined;

  const acceptChange = (nextValue) => {
    if (value === undefined) setInternalValue(nextValue);
    onChange?.(nextValue);
  };

  const handleApply = (nextValue) => {
    acceptChange(nextValue);
    setIsOpen(false);
  };

  const handleClear = () => {
    acceptChange(null);
    setIsOpen(false);
  };

  const handleBlur = (event) => {
    if (!isOpen) onBlur?.(event);
  };

  const fieldPlaceholder =
    placeholder ??
    (isRange
      ? "Select date range"
      : type === "datetime-local"
        ? "Select date and time"
        : "Select date");

  return (
    <FormField
      id={id ?? controlFallbackId}
      label={label}
      required={required}
      optional={optional}
      helperText={helperText}
      error={error}
      disabled={disabled}
      size={size}
      className={cx(
        wrapperClassName,
        !fullWidth && datePickerStyles.fitWrapper,
      )}
    >
      {({ id: controlId, describedBy, errorId }) => {
        const dialogId = `${controlId}-date-dialog`;
        const describedByIds = [describedBy, externalDescribedBy]
          .filter(Boolean)
          .join(" ");
        const controlClasses = cx(
          datePickerStyles.control,
          fieldWrapperStyles.size[size] ?? fieldWrapperStyles.size.md,
          sharedStyles.borderRadius[rounded] ?? sharedStyles.borderRadius.md,
          isOpen && datePickerStyles.open,
          status && fieldWrapperStyles.status[status],
          disabled && datePickerStyles.disabled,
          fullWidth && "w-full",
          className,
        );

        return (
          <div className={datePickerStyles.wrapper}>
            <div className={controlClasses} data-state={status}>
              <button
                id={controlId}
                type="button"
                disabled={disabled}
                aria-haspopup="dialog"
                aria-expanded={isOpen}
                aria-controls={isOpen ? dialogId : undefined}
                aria-describedby={describedByIds || undefined}
                aria-errormessage={errorId ?? externalErrorMessage}
                aria-invalid={status === "error" || undefined}
                aria-required={required || undefined}
                className={datePickerStyles.trigger}
                onClick={() => setIsOpen(true)}
                onFocus={onFocus}
                onBlur={handleBlur}
              >
                <span
                  className={cx(
                    datePickerStyles.triggerText,
                    displayValue
                      ? datePickerStyles.selectedValue
                      : datePickerStyles.placeholder,
                  )}
                >
                  {displayValue || fieldPlaceholder}
                </span>
                <span className={datePickerStyles.icon} aria-hidden="true">
                  <FiCalendar />
                </span>
              </button>

              {isClearable && hasSelection && !disabled && (
                <button
                  type="button"
                  className={datePickerStyles.clearButton}
                  aria-label="Clear date selection"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={(event) => {
                    event.stopPropagation();
                    handleClear();
                  }}
                >
                  <FiX aria-hidden="true" />
                </button>
              )}
            </div>

            {name && isRange ? (
              <>
                <input
                  type="hidden"
                  name={`${name}.startDate`}
                  value={startDate ? dateToKey(startDate) : ""}
                  disabled={disabled}
                />
                <input
                  type="hidden"
                  name={`${name}.endDate`}
                  value={endDate ? dateToKey(endDate) : ""}
                  disabled={disabled}
                />
              </>
            ) : (
              name && (
                <input
                  type="hidden"
                  name={name}
                  value={
                    currentValue instanceof Date
                      ? type === "datetime-local"
                        ? `${dateToKey(currentValue)}T${String(currentValue.getHours()).padStart(2, "0")}:${String(currentValue.getMinutes()).padStart(2, "0")}`
                        : dateToKey(currentValue)
                      : String(currentValue ?? "")
                  }
                  disabled={disabled}
                />
              )
            )}

            {isOpen && (
              <DateRangeModal
                id={dialogId}
                type={type}
                selectionMode={isRange ? "range" : "single"}
                value={currentValue}
                minDate={minDate}
                maxDate={maxDate}
                disabledDates={disabledDates}
                title={title}
                subtitle={subtitle}
                onApply={handleApply}
                onCancel={() => setIsOpen(false)}
                onClear={handleClear}
              />
            )}
          </div>
        );
      }}
    </FormField>
  );
}

export default DatePicker;
