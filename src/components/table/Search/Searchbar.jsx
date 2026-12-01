import { useId } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import {
  cx,
  dataTableStyles,
  fieldWrapperStyles,
  inputElementStyles,
  inputStyles,
  sharedStyles,
} from "../../../utils/styles.js";

function Searchbar({
  value = "",
  onChange,
  placeholder = "Search records...",
  label = "Search table",
  disabled = false,
}) {
  const generatedId = useId();
  const inputId = `data-table-search-${generatedId.replaceAll(":", "")}`;

  return (
    <div
      role="search"
      className={cx(
        fieldWrapperStyles.base,
        fieldWrapperStyles.variant.subtle,
        dataTableStyles.searchField,
        sharedStyles.borderRadius.md,
        disabled && "cursor-not-allowed opacity-70",
      )}
    >
      <label className="sr-only" htmlFor={inputId}>
        {label}
      </label>
      <span className={inputStyles.icon} aria-hidden="true">
        <FiSearch />
      </span>
      <input
        id={inputId}
        type="search"
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        className={cx(
          inputElementStyles.base,
          dataTableStyles.searchInput,
        )}
        onChange={(event) => onChange?.(event.currentTarget.value)}
      />
      {value && !disabled ? (
        <button
          type="button"
          className={inputStyles.action}
          aria-label="Clear table search"
          onClick={() => onChange?.("")}
        >
          <FiX aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

export default Searchbar;
