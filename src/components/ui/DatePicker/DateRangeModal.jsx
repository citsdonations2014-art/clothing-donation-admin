import { useEffect, useId, useMemo, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { cx, datePickerStyles } from "../../../utils/styles.js";
import {
  dateToKey,
  formatDateLabel,
  pad,
  parseDateValue,
} from "./dateUtils.js";

const weekdays = [
  { label: "Su", name: "Sunday" },
  { label: "Mo", name: "Monday" },
  { label: "Tu", name: "Tuesday" },
  { label: "We", name: "Wednesday" },
  { label: "Th", name: "Thursday" },
  { label: "Fr", name: "Friday" },
  { label: "Sa", name: "Saturday" },
];

const getValueRange = (value) => {
  if (Array.isArray(value)) {
    return { startValue: value[0], endValue: value[1] };
  }
  return {
    startValue: value?.startDate ?? value?.start ?? value,
    endValue: value?.endDate ?? value?.end,
  };
};

const getTimeFromValue = (value) => {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return `${pad(value.getHours())}:${pad(value.getMinutes())}`;
  }
  if (typeof value === "string" && value.includes("T")) {
    const time = value.slice(value.indexOf("T") + 1, value.indexOf("T") + 6);
    if (/^\d{2}:\d{2}$/.test(time)) return time;
  }
  const now = new Date();
  return `${pad(now.getHours())}:${pad(now.getMinutes())}`;
};

function DateRangeModal({
  open = true,
  id,
  type = "date",
  selectionMode = "single",
  value,
  minDate,
  maxDate,
  disabledDates = [],
  title,
  subtitle,
  onApply,
  onCancel,
  onClear,
}) {
  const generatedId = useId();
  const modalId = id ?? `date-picker-modal-${generatedId.replaceAll(":", "")}`;
  const titleId = `${modalId}-title`;
  const descriptionId = `${modalId}-description`;
  const monthSelectId = `${modalId}-month`;
  const yearSelectId = `${modalId}-year`;
  const timeInputId = `${modalId}-time`;
  const isRange = selectionMode === "range" && type === "date";
  const range = getValueRange(value);
  const initialStart = parseDateValue(range.startValue);
  const initialEnd = isRange ? parseDateValue(range.endValue) : null;
  const initialDate = initialStart ?? new Date();
  const [viewMonth, setViewMonth] = useState(
    () => new Date(initialDate.getFullYear(), initialDate.getMonth(), 1),
  );
  const [draftStart, setDraftStart] = useState(initialStart);
  const [draftEnd, setDraftEnd] = useState(initialEnd);
  const [isSelectingEnd, setIsSelectingEnd] = useState(false);
  const [draftTime, setDraftTime] = useState(() => getTimeFromValue(value));
  const [focusedDateKey, setFocusedDateKey] = useState(dateToKey(initialDate));
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const calendarRef = useRef(null);
  const restoreDateFocusRef = useRef(false);

  const now = new Date();
  const todayKey = dateToKey(now);
  const minDateValue = parseDateValue(minDate);
  const maxDateValue = parseDateValue(maxDate);
  const minKey = minDateValue ? dateToKey(minDateValue) : undefined;
  const maxKey = maxDateValue ? dateToKey(maxDateValue) : undefined;
  const disabledDateKeys = useMemo(
    () =>
      new Set(
        (Array.isArray(disabledDates) ? disabledDates : []).map((date) => {
          const parsed = parseDateValue(date);
          return parsed ? dateToKey(parsed) : undefined;
        }),
      ),
    [disabledDates],
  );

  const monthName = new Intl.DateTimeFormat("en", { month: "long" }).format(
    viewMonth,
  );
  const year = viewMonth.getFullYear();
  const currentYear = now.getFullYear();
  const firstDayOfMonth = new Date(year, viewMonth.getMonth(), 1);
  const weekCount = Math.ceil(
    (firstDayOfMonth.getDay() +
      new Date(year, viewMonth.getMonth() + 1, 0).getDate()) /
      7,
  );
  const firstCalendarDay = new Date(
    year,
    viewMonth.getMonth(),
    1 - firstDayOfMonth.getDay(),
  );
  const calendarDays = Array.from({ length: weekCount * 7 }, (_, index) => {
    const date = new Date(firstCalendarDay);
    date.setDate(firstCalendarDay.getDate() + index);
    return date;
  });
  const weeks = Array.from({ length: weekCount }, (_, index) =>
    calendarDays.slice(index * 7, index * 7 + 7),
  );

  const dateIsDisabled = (date) => {
    const key = dateToKey(date);
    return (
      (minKey && key < minKey) ||
      (maxKey && key > maxKey) ||
      disabledDateKeys.has(key)
    );
  };

  const enabledFocusDate =
    calendarDays.find(
      (date) => dateToKey(date) === focusedDateKey && !dateIsDisabled(date),
    ) ??
    calendarDays.find(
      (date) =>
        date.getMonth() === viewMonth.getMonth() && !dateIsDisabled(date),
    );
  const tabStopDateKey = enabledFocusDate
    ? dateToKey(enabledFocusDate)
    : undefined;

  useEffect(() => {
    if (!open) return undefined;
    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();

    return () => {
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!restoreDateFocusRef.current) return;
    calendarRef.current
      ?.querySelector(`[data-date="${focusedDateKey}"]`)
      ?.focus();
    restoreDateFocusRef.current = false;
  }, [focusedDateKey, viewMonth]);

  if (!open) return null;

  const isDateSelected = (date) => {
    const key = dateToKey(date);
    if (!isRange) return Boolean(draftStart && key === dateToKey(draftStart));
    return Boolean(
      (draftStart && key === dateToKey(draftStart)) ||
      (draftEnd && key === dateToKey(draftEnd)),
    );
  };

  const isDateInRange = (date) => {
    if (!isRange || !draftStart || !draftEnd) return false;
    const key = dateToKey(date);
    return key > dateToKey(draftStart) && key < dateToKey(draftEnd);
  };

  const chooseDate = (date) => {
    if (dateIsDisabled(date)) return;
    const key = dateToKey(date);
    setFocusedDateKey(key);
    if (date.getMonth() !== viewMonth.getMonth()) {
      setViewMonth(new Date(date.getFullYear(), date.getMonth(), 1));
    }

    if (!isRange) {
      setDraftStart(date);
      return;
    }

    if (!isSelectingEnd || !draftStart) {
      setDraftStart(date);
      setDraftEnd(null);
      setIsSelectingEnd(true);
      return;
    }

    if (key < dateToKey(draftStart)) {
      setDraftEnd(draftStart);
      setDraftStart(date);
    } else {
      setDraftEnd(date);
    }
    setIsSelectingEnd(false);
  };

  const moveCalendarFocus = (event, date, dayOffset) => {
    event.preventDefault();
    const nextDate = new Date(date);
    let attempts = 0;
    do {
      nextDate.setDate(nextDate.getDate() + dayOffset);
      attempts += 1;
    } while (dateIsDisabled(nextDate) && attempts < 366);
    if (dateIsDisabled(nextDate)) return;

    setFocusedDateKey(dateToKey(nextDate));
    restoreDateFocusRef.current = true;
    if (nextDate.getMonth() !== viewMonth.getMonth()) {
      setViewMonth(new Date(nextDate.getFullYear(), nextDate.getMonth(), 1));
    }
  };

  const handleDateKeyDown = (event, date) => {
    const offsetByKey = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
    };
    const offset = offsetByKey[event.key];
    if (offset) moveCalendarFocus(event, date, offset);
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      chooseDate(date);
    }
  };

  const handleDialogKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onCancel?.();
      return;
    }

    if (event.key !== "Tab") return;
    const focusable = dialogRef.current?.querySelectorAll(
      'button:not(:disabled):not([tabindex="-1"]), select:not(:disabled), input:not(:disabled)',
    );
    if (!focusable?.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const changeMonth = (month) => setViewMonth(new Date(year, month, 1));
  const changeYear = (nextYear) =>
    setViewMonth(new Date(nextYear, viewMonth.getMonth(), 1));

  const selectToday = () => {
    if (dateIsDisabled(now)) return;
    setViewMonth(new Date(now.getFullYear(), now.getMonth(), 1));
    setFocusedDateKey(todayKey);
    if (isRange) {
      setDraftStart(now);
      setDraftEnd(now);
      setIsSelectingEnd(false);
    } else {
      setDraftStart(now);
    }
  };

  const canApply = isRange
    ? Boolean(draftStart && draftEnd && !isSelectingEnd)
    : Boolean(draftStart);

  const applySelection = () => {
    if (!canApply) return;
    if (isRange) {
      onApply?.({
        startDate: dateToKey(draftStart),
        endDate: dateToKey(draftEnd),
      });
      return;
    }

    const dateKey = dateToKey(draftStart);
    onApply?.(type === "datetime-local" ? `${dateKey}T${draftTime}` : dateKey);
  };

  const changeMonthBy = (delta) => {
    setViewMonth(new Date(year, viewMonth.getMonth() + delta, 1));
  };

  const minYear = Math.min(
    minDateValue?.getFullYear() ?? currentYear - 100,
    year,
  );
  const maxYear = Math.max(
    maxDateValue?.getFullYear() ?? currentYear + 20,
    year,
  );
  const yearOptions = Array.from(
    { length: Math.max(1, maxYear - minYear + 1) },
    (_, index) => minYear + index,
  );
  const titleText =
    title ??
    (isRange
      ? "Select Date Range"
      : type === "datetime-local"
        ? "Select Date and Time"
        : "Select Date");

  return (
    <div
      className={datePickerStyles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel?.();
      }}
    >
      <section
        ref={dialogRef}
        id={modalId}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className={datePickerStyles.dialog}
        onKeyDown={handleDialogKeyDown}
      >
        <header className={datePickerStyles.header}>
          <div>
            <h2 id={titleId} className={datePickerStyles.title}>
              {titleText}
            </h2>
            <p id={descriptionId} className={datePickerStyles.subtitle}>
              {subtitle ??
                (isRange
                  ? "Choose a start and end date."
                  : type === "datetime-local"
                    ? "Choose a date and time."
                    : "Choose a date to continue.")}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close date picker"
            className={datePickerStyles.closeButton}
            onClick={onCancel}
          >
            <FiX aria-hidden="true" />
          </button>
        </header>

        <div className={datePickerStyles.body}>
          <div className={datePickerStyles.navigation}>
            <button
              type="button"
              aria-label="Previous month"
              className={datePickerStyles.navigationButton}
              onClick={() => changeMonthBy(-1)}
            >
              <FiChevronLeft aria-hidden="true" />
            </button>

            <div className={datePickerStyles.monthYearGroup}>
              <label className="sr-only" htmlFor={monthSelectId}>
                Month
              </label>
              <select
                id={monthSelectId}
                aria-label="Month"
                className={datePickerStyles.monthYearSelect}
                value={viewMonth.getMonth()}
                onChange={(event) => changeMonth(Number(event.target.value))}
              >
                {Array.from({ length: 12 }, (_, month) => (
                  <option key={month} value={month}>
                    {new Intl.DateTimeFormat("en", { month: "long" }).format(
                      new Date(year, month, 1),
                    )}
                  </option>
                ))}
              </select>
              <label className="sr-only" htmlFor={yearSelectId}>
                Year
              </label>
              <select
                id={yearSelectId}
                aria-label="Year"
                className={datePickerStyles.monthYearSelect}
                value={year}
                onChange={(event) => changeYear(Number(event.target.value))}
              >
                {yearOptions.map((yearOption) => (
                  <option key={yearOption} value={yearOption}>
                    {yearOption}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              aria-label="Next month"
              className={datePickerStyles.navigationButton}
              onClick={() => changeMonthBy(1)}
            >
              <FiChevronRight aria-hidden="true" />
            </button>
          </div>

          <div className={datePickerStyles.summary} aria-live="polite">
            {draftStart ? formatDateLabel(draftStart) : "Select date"}
            {isRange && (
              <>
                <span
                  aria-hidden="true"
                  className={datePickerStyles.rangeSeparator}
                >
                  →
                </span>
                {draftEnd ? formatDateLabel(draftEnd) : "Select end date"}
              </>
            )}
          </div>

          <div
            ref={calendarRef}
            className={datePickerStyles.calendar}
            role="grid"
            aria-label={`${monthName} ${year}`}
          >
            <div role="row" className={datePickerStyles.weekdayGrid}>
              {weekdays.map((day) => (
                <div
                  key={day.label}
                  role="columnheader"
                  className={datePickerStyles.weekday}
                  aria-label={day.name}
                >
                  {day.label}
                </div>
              ))}
            </div>
            {weeks.map((week, weekIndex) => (
              <div
                key={`week-${weekIndex}`}
                role="row"
                className={datePickerStyles.dayGrid}
              >
                {week.map((date) => {
                  const key = dateToKey(date);
                  const selected = isDateSelected(date);
                  const inRange = isDateInRange(date);
                  const disabled = dateIsDisabled(date);
                  const outsideMonth = date.getMonth() !== viewMonth.getMonth();
                  const isToday = key === todayKey;

                  return (
                    <button
                      key={key}
                      type="button"
                      role="gridcell"
                      data-date={key}
                      aria-label={formatDateLabel(date, { weekday: "long" })}
                      aria-current={isToday ? "date" : undefined}
                      aria-selected={selected || undefined}
                      aria-disabled={disabled || undefined}
                      disabled={disabled}
                      tabIndex={key === tabStopDateKey ? 0 : -1}
                      className={cx(
                        datePickerStyles.day,
                        outsideMonth && datePickerStyles.dayOutside,
                        inRange && datePickerStyles.dayInRange,
                        isToday && datePickerStyles.dayToday,
                        selected && datePickerStyles.daySelected,
                        disabled && datePickerStyles.dayDisabled,
                      )}
                      onClick={() => chooseDate(date)}
                      onKeyDown={(event) => handleDateKeyDown(event, date)}
                    >
                      {date.getDate()}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {type === "datetime-local" && (
            <div className={datePickerStyles.timeSection}>
              <label
                htmlFor={timeInputId}
                className={datePickerStyles.timeLabel}
              >
                Time
              </label>
              <input
                id={timeInputId}
                type="time"
                value={draftTime}
                className={datePickerStyles.timeInput}
                onChange={(event) => setDraftTime(event.target.value)}
              />
            </div>
          )}

          <footer className={datePickerStyles.footer}>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className={datePickerStyles.secondaryButton}
                disabled={dateIsDisabled(now)}
                onClick={selectToday}
              >
                Today
              </button>
              <button
                type="button"
                className={datePickerStyles.clearSelectionButton}
                onClick={onClear}
              >
                Clear
              </button>
            </div>
            <div className={datePickerStyles.footerActions}>
              <button
                type="button"
                className={datePickerStyles.secondaryButton}
                onClick={onCancel}
              >
                Cancel
              </button>
              <button
                type="button"
                className={datePickerStyles.primaryButton}
                disabled={!canApply}
                onClick={applySelection}
              >
                Apply
              </button>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}

export default DateRangeModal;
