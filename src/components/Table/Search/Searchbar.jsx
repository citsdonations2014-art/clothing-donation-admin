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
        fieldWrapperStyles.variant.outlined,
        dataTableStyles.searchField,
        sharedStyles.borderRadius.lg,
        disabled && "cursor-not-allowed opacity-70",
      )}
    >
      <label className={dataTableStyles.searchIcon} htmlFor={inputId}>
        <FiSearch className="size-4" aria-hidden="true" />
        <span className="sr-only">{label}</span>
      </label>
      <input
        id={inputId}
        type="search"
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        className={cx(inputElementStyles.base, dataTableStyles.searchInput)}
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
