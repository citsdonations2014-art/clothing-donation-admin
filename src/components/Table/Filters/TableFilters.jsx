import DatePicker from "../../ui/DatePicker/DatePicker.jsx";
import Dropdown from "../../ui/Dropdown/Dropdown.jsx";
import { dataTableStyles } from "../../../utils/styles.js";

const fieldProps = {
  size: "sm",
  className: dataTableStyles.field,
  isClearable: true,
};

export default function TableFilters({
  filters,
  values,
  onChange,
  disabled,
}) {
  return (
    <div
      role="group"
      aria-label="Table filters"
      className={dataTableStyles.filters}
    >
      {filters.map(({ key, label, placeholder, type, options }) =>
        type === "date" ? (
          <DatePicker
            {...fieldProps}
            key={key}
            label={label}
            placeholder={placeholder}
            disabled={disabled}
            value={values[key] ?? null}
            onChange={(value) => onChange(key, value)}
          />
        ) : (
          <Dropdown
            {...fieldProps}
            key={key}
            label={label}
            placeholder={placeholder ?? "All"}
            options={options}
            disabled={disabled}
            value={values[key] ?? null}
            onChange={(option) => onChange(key, option?.value ?? null)}
          />
        ),
      )}
    </div>
  );
}
