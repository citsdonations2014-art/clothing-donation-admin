import {
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import { FiChevronDown, FiX } from "react-icons/fi";
import { FormField } from "../../Forms/Form.jsx";
import {
  cx,
  dropdownStyles,
  fieldWrapperStyles,
  inputStyles,
  sharedStyles,
} from "../../../utils/styles.js";

const normalizeOption = (option) =>
  option !== null && typeof option === "object"
    ? {
        ...option,
        label: option.label ?? String(option.value ?? ""),
        disabled: option.disabled ?? option.isDisabled ?? false,
      }
    : { label: String(option), value: option };

const normalizeOptions = (options) => options.map(normalizeOption);

const optionSearchText = (option) => {
  const label =
    typeof option.label === "string" || typeof option.label === "number"
      ? option.label
      : option.value;
  return `${label} ${option.value ?? ""}`.toLowerCase();
};

const filterOptions = (options, query) => {
  if (!query) return options;
  const normalizedQuery = query.trim().toLowerCase();
  return options.filter((option) =>
    optionSearchText(option).includes(normalizedQuery),
  );
};

const selectedOptionFor = (value, options) => {
  if (value === null || value === undefined || value === "") return undefined;

  const valueToMatch =
    typeof value === "object" && value !== null ? value.value : value;
  const match = options.find(
    (option) =>
      Object.is(option.value, valueToMatch) ||
      String(option.value) === String(valueToMatch),
  );

  if (match) return match;
  return typeof value === "object" && value !== null
    ? normalizeOption(value)
    : { label: String(value), value };
};

const firstEnabledIndex = (options, start = 0, direction = 1) => {
  for (let index = 0; index < options.length; index += 1) {
    const candidate =
      (start + index * direction + options.length) % options.length;
    if (!options[candidate]?.disabled) return candidate;
  }
  return -1;
};

const nextEnabledIndex = (options, currentIndex, direction) => {
  if (!options.length) return -1;
  const start = currentIndex < 0 ? (direction > 0 ? -1 : 0) : currentIndex;

  for (let step = 1; step <= options.length; step += 1) {
    const candidate =
      (start + step * direction + options.length) % options.length;
    if (!options[candidate]?.disabled) return candidate;
  }
  return -1;
};

const displayLabel = (option) => {
  if (!option) return "";
  return typeof option.label === "string" || typeof option.label === "number"
    ? String(option.label)
    : String(option.value ?? "");
};

function Dropdown({
  id,
  name,
  label,
  type = "select",
  options = [],
  value,
  defaultValue,
  onChange,
  onBlur,
  onFocus,
  placeholder = "Select an option",
  required = false,
  optional = false,
  disabled = false,
  error,
  helperText,
  success = false,
  isClearable = false,
  isLoading = false,
  loadingMessage = "Loading options...",
  noOptionsMessage,
  formatOptionLabel,
  size = "sm",
  variant = "outlined",
  rounded = "md",
  menuPlacement = "bottom",
  fullWidth = true,
  className,
  wrapperClassName,
  inputRef: suppliedInputRef,
  "aria-describedby": externalDescribedBy,
  "aria-invalid": externalInvalid,
  "aria-errormessage": externalErrorMessage,
  "aria-label": ariaLabel,
}) {
  const generatedId = useId();
  const fallbackId =
    id ?? name ?? `dropdown-${generatedId.replaceAll(":", "")}`;
  const isSearchable = type === "search";
  const normalizedOptions = useMemo(
    () => normalizeOptions(Array.isArray(options) ? options : []),
    [options],
  );
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const currentValue = value !== undefined ? value : internalValue;
  const selectedOption = selectedOptionFor(currentValue, normalizedOptions);
  const selectedIndex = selectedOption
    ? normalizedOptions.findIndex(
        (option) => option.value === selectedOption.value,
      )
    : -1;
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef(null);
  const menuRef = useRef(null);
  const innerInputRef = useRef(null);

  const filteredOptions = useMemo(
    () => filterOptions(normalizedOptions, isSearchable ? searchTerm : ""),
    [normalizedOptions, isSearchable, searchTerm],
  );
  const invalid = Boolean(
    error || externalInvalid === true || externalInvalid === "true",
  );
  const status = invalid ? "error" : success ? "success" : undefined;

  useEffect(() => {
    if (!isOpen) return undefined;

    const closeOnOutsidePointer = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm("");
        setActiveIndex(-1);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [isOpen]);

  useEffect(() => {
    const activeOption = menuRef.current?.querySelector('[data-active="true"]');
    activeOption?.scrollIntoView?.({ block: "nearest" });
  }, [activeIndex, isOpen]);

  useImperativeHandle(suppliedInputRef, () => innerInputRef.current, []);

  const setControlRef = useCallback((element) => {
    innerInputRef.current = element;
  }, []);

  const openMenu = () => {
    if (disabled) return;
    setSearchTerm("");
    setActiveIndex(
      isLoading
        ? -1
        : selectedIndex >= 0 && !normalizedOptions[selectedIndex]?.disabled
          ? selectedIndex
          : firstEnabledIndex(normalizedOptions),
    );
    setIsOpen(true);
  };

  const closeMenu = () => {
    setIsOpen(false);
    setSearchTerm("");
    setActiveIndex(-1);
  };

  const chooseOption = (option) => {
    if (!option || option.disabled || isLoading) return;
    if (value === undefined) setInternalValue(option.value);
    onChange?.(option, { action: "select-option" });
    closeMenu();
  };

  const clearSelection = () => {
    if (value === undefined) setInternalValue("");
    onChange?.(null, { action: "clear" });
    closeMenu();
    innerInputRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (isLoading && event.key !== "Escape") return;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        openMenu();
        return;
      }
      setActiveIndex((current) =>
        nextEnabledIndex(
          filteredOptions,
          current,
          event.key === "ArrowDown" ? 1 : -1,
        ),
      );
      return;
    }

    if (event.key === "Home" && isOpen) {
      event.preventDefault();
      setActiveIndex(firstEnabledIndex(filteredOptions));
      return;
    }

    if (event.key === "End" && isOpen) {
      event.preventDefault();
      setActiveIndex(
        firstEnabledIndex(filteredOptions, filteredOptions.length - 1, -1),
      );
      return;
    }

    if (event.key === "Enter" || (event.key === " " && !isSearchable)) {
      if (!isOpen) {
        event.preventDefault();
        openMenu();
      } else if (activeIndex >= 0) {
        event.preventDefault();
        chooseOption(filteredOptions[activeIndex]);
      }
      return;
    }

    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      closeMenu();
    }
  };

  const handleSearchChange = (event) => {
    const nextSearchTerm = event.target.value;
    const nextFilteredOptions = filterOptions(
      normalizedOptions,
      nextSearchTerm,
    );
    setSearchTerm(nextSearchTerm);
    setActiveIndex(firstEnabledIndex(nextFilteredOptions));
    setIsOpen(true);
  };

  const handleBlur = (event) => {
    onBlur?.(event);
    if (!rootRef.current?.contains(event.relatedTarget)) closeMenu();
  };

  return (
    <FormField
      id={id ?? fallbackId}
      label={label}
      required={required}
      optional={optional}
      helperText={helperText}
      error={error}
      disabled={disabled}
      size={size}
      className={cx(wrapperClassName, !fullWidth && "w-fit")}
    >
      {({ id: controlId, describedBy, errorId }) => {
        const listboxId = `${controlId}-listbox`;
        const labelledBy = label ? `${controlId}-label` : undefined;
        const describedByIds = [describedBy, externalDescribedBy]
          .filter(Boolean)
          .join(" ");
        const controlClasses = cx(
          fieldWrapperStyles.base,
          fieldWrapperStyles.variant[variant] ??
            fieldWrapperStyles.variant.outlined,
          fieldWrapperStyles.size[size] ?? fieldWrapperStyles.size.md,
          sharedStyles.borderRadius[rounded] ?? sharedStyles.borderRadius.md,
          status && fieldWrapperStyles.status[status],
          disabled && "cursor-not-allowed bg-[var(--disabled-bg)] opacity-70",
          fullWidth && "w-full",
          className,
        );

        return (
          <div
            ref={rootRef}
            className="relative min-w-0"
            data-state={status}
            aria-busy={isLoading || undefined}
          >
            <div
              className={controlClasses}
              onClick={() => {
                if (isSearchable) {
                  innerInputRef.current?.focus();
                  return;
                }
                innerInputRef.current?.focus();
                if (isOpen) closeMenu();
                else openMenu();
              }}
            >
              {isSearchable ? (
                <input
                  ref={setControlRef}
                  id={controlId}
                  type="text"
                  role="combobox"
                  autoComplete="off"
                  value={isOpen ? searchTerm : displayLabel(selectedOption)}
                  placeholder={placeholder}
                  disabled={disabled}
                  aria-label={ariaLabel}
                  aria-labelledby={labelledBy}
                  aria-describedby={describedByIds || undefined}
                  aria-errormessage={errorId ?? externalErrorMessage}
                  aria-invalid={invalid || undefined}
                  aria-required={required || undefined}
                  aria-autocomplete="list"
                  aria-haspopup="listbox"
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? listboxId : undefined}
                  aria-activedescendant={
                    isOpen && activeIndex >= 0
                      ? `${listboxId}-option-${activeIndex}`
                      : undefined
                  }
                  className={dropdownStyles.searchInput}
                  onChange={handleSearchChange}
                  onFocus={(event) => {
                    onFocus?.(event);
                    if (!isOpen) openMenu();
                  }}
                  onBlur={handleBlur}
                  onKeyDown={handleKeyDown}
                />
              ) : (
                <button
                  ref={setControlRef}
                  id={controlId}
                  type="button"
                  role="combobox"
                  disabled={disabled}
                  aria-label={ariaLabel}
                  aria-labelledby={labelledBy}
                  aria-describedby={describedByIds || undefined}
                  aria-errormessage={errorId ?? externalErrorMessage}
                  aria-invalid={invalid || undefined}
                  aria-required={required || undefined}
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? listboxId : undefined}
                  aria-haspopup="listbox"
                  aria-activedescendant={
                    isOpen && activeIndex >= 0
                      ? `${listboxId}-option-${activeIndex}`
                      : undefined
                  }
                  className={dropdownStyles.trigger}
                  onFocus={onFocus}
                  onBlur={handleBlur}
                  onKeyDown={handleKeyDown}
                >
                  <span
                    className={cx(
                      "min-w-0 flex-1 truncate",
                      selectedOption
                        ? "text-[var(--color-text)]"
                        : "text-[var(--color-placeholder)]",
                    )}
                  >
                    {selectedOption ? selectedOption.label : placeholder}
                  </span>
                </button>
              )}

              {isClearable && selectedOption && !disabled && (
                <button
                  type="button"
                  className={inputStyles.action}
                  aria-label="Clear selection"
                  onMouseDown={(event) => event.preventDefault()}
                  onBlur={handleBlur}
                  onClick={(event) => {
                    event.stopPropagation();
                    clearSelection();
                  }}
                >
                  <FiX aria-hidden="true" />
                </button>
              )}

              <span
                className={cx(
                  inputStyles.icon,
                  "transition-transform duration-150",
                  isOpen && "rotate-180",
                )}
                aria-hidden="true"
              >
                <FiChevronDown />
              </span>
            </div>

            {name && (
              <input
                type="hidden"
                name={name}
                value={selectedOption ? String(selectedOption.value) : ""}
                disabled={disabled}
              />
            )}

            {isOpen && (
              <div
                ref={menuRef}
                id={listboxId}
                role="listbox"
                aria-labelledby={labelledBy}
                aria-label={labelledBy ? undefined : (ariaLabel ?? placeholder)}
                className={cx(
                  dropdownStyles.menu,
                  dropdownStyles.menuPlacement[menuPlacement] ??
                    dropdownStyles.menuPlacement.bottom,
                )}
              >
                {isLoading ? (
                  <div className={dropdownStyles.message} role="status">
                    {typeof loadingMessage === "function"
                      ? loadingMessage({ inputValue: searchTerm })
                      : loadingMessage}
                  </div>
                ) : filteredOptions.length ? (
                  filteredOptions.map((option, index) => {
                    const optionId = `${listboxId}-option-${index}`;
                    const isActive = activeIndex === index;
                    const isSelected =
                      selectedOption &&
                      String(selectedOption.value) === String(option.value);

                    return (
                      <div
                        key={`${String(option.value)}-${index}`}
                        id={optionId}
                        role="option"
                        aria-selected={Boolean(isSelected)}
                        aria-disabled={option.disabled || undefined}
                        data-active={isActive || undefined}
                        className={cx(
                          dropdownStyles.option,
                          isActive && dropdownStyles.optionActive,
                          isSelected && dropdownStyles.optionSelected,
                          option.disabled && dropdownStyles.optionDisabled,
                        )}
                        onMouseEnter={() => {
                          if (!option.disabled) setActiveIndex(index);
                        }}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => chooseOption(option)}
                      >
                        {formatOptionLabel?.(option, {
                          inputValue: searchTerm,
                        }) ?? option.label}
                      </div>
                    );
                  })
                ) : (
                  <div className={dropdownStyles.message} role="status">
                    {typeof noOptionsMessage === "function"
                      ? noOptionsMessage({ inputValue: searchTerm })
                      : (noOptionsMessage ??
                        (isSearchable && searchTerm
                          ? "No matching options"
                          : "No options available"))}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      }}
    </FormField>
  );
}

export default Dropdown;
