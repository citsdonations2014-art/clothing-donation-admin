import { useMemo, useRef, useState } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiCheck,
  FiDownload,
  FiEdit2,
  FiEye,
  FiPause,
  FiRefreshCw,
  FiTrash2,
  FiUpload,
} from "react-icons/fi";
import { LuChevronsUpDown } from "react-icons/lu";
import Button from "../../ui/Buttons/Button/Button.jsx";
import IconsButton from "../../ui/Buttons/Button/IconsButton.jsx";
import TransparentButton from "../../ui/Buttons/Transparent/Transparent.jsx";
import { dateToKey, parseDateValue } from "../../ui/DatePicker/dateUtils.js";
import EmptyState from "../EmptyState/EmptyState.jsx";
import TableFilters from "../Filters/TableFilters.jsx";
import Pagination from "../Pagination/Pagination.jsx";
import PhotoPreview from "../PhotoPreview/PhotoPreview.jsx";
import Searchbar from "../Search/Searchbar.jsx";
import Skeleton from "../Skeleton/Skeleton.jsx";
import { checkboxStyles, cx, dataTableStyles } from "../../../utils/styles.js";

const standardActions = [
  { key: "view", label: "View", icon: FiEye },
  { key: "edit", label: "Edit", icon: FiEdit2 },
  { key: "delete", label: "Delete", icon: FiTrash2 },
];
const noFilters = [];

const getRowId = (row, rowKey, index) => {
  if (typeof rowKey === "function") return rowKey(row, index);
  return row?.[rowKey] ?? row?.id ?? index;
};

const getColumnValue = (row, column, index) => {
  const accessor = column.accessor ?? column.key;
  if (typeof accessor === "function") return accessor(row, index);
  if (typeof accessor !== "string") return undefined;
  return accessor.split(".").reduce((value, key) => value?.[key], row);
};

function matchesFilter(row, filter, selectedValue, index) {
  if (selectedValue == null || selectedValue === "") return true;
  const value = getColumnValue(row, filter, index);
  if (filter.type === "date") {
    const date = parseDateValue(value);
    if (!date) return false;
    const dateKey = dateToKey(date);
    if (filter.operator === "gte") return dateKey >= selectedValue;
    if (filter.operator === "lte") return dateKey <= selectedValue;
    return dateKey === selectedValue;
  }
  return Array.isArray(value)
    ? value.includes(selectedValue)
    : value === selectedValue;
}

function renderCell(column, value, row, index, id) {
  if (column.render) return column.render(value, row, index);
  if (column.type === "photos") return <PhotoPreview urls={value} />;
  if (column.type === "switch" && typeof value === "boolean") {
    return (
      <button
        type="button"
        role="switch"
        aria-checked={value}
        aria-label={`${column.label ?? "Active"} for ${id}`}
        disabled={!column.onChange}
        className="group/switch inline-flex h-8 cursor-pointer items-center rounded-full px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] disabled:cursor-default"
        onClick={(event) => {
          event.stopPropagation();
          column.onChange?.(row, !value);
        }}
      >
        <span
          aria-hidden="true"
          className="relative h-5 w-9 rounded-full bg-[var(--border)] transition-colors after:absolute after:start-0.5 after:top-0.5 after:size-4 after:rounded-full after:bg-[var(--color-surface)] after:shadow-sm after:transition-transform group-aria-checked/switch:bg-[var(--color-primary)] group-aria-checked/switch:after:translate-x-4 rtl:group-aria-checked/switch:after:-translate-x-4"
        />
      </button>
    );
  }
  return value == null || value === "" ? "—" : String(value);
}

const toSearchText = (value) => {
  if (value === null || value === undefined || typeof value === "boolean") {
    return "";
  }
  if (value instanceof Date) return value.toLocaleDateString();
  if (Array.isArray(value)) return value.map(toSearchText).join(" ");
  if (typeof value === "object") return "";
  return String(value);
};

const compareValues = (left, right) => {
  if (left === right) return 0;
  if (left === null || left === undefined || left === "") return 1;
  if (right === null || right === undefined || right === "") return -1;
  if (left instanceof Date && right instanceof Date) {
    return left.getTime() - right.getTime();
  }
  if (typeof left === "number" && typeof right === "number") {
    return left - right;
  }
  return String(left).localeCompare(String(right), undefined, {
    numeric: true,
    sensitivity: "base",
  });
};

const csvValue = (value) => {
  let normalized = value instanceof Date ? value.toISOString() : (value ?? "");
  if (typeof normalized === "string" && /^[\t\r ]*[=+\-@]/.test(normalized)) {
    normalized = `'${normalized}`;
  }
  return `"${String(normalized).replaceAll('"', '""')}"`;
};

function downloadCsv(rows, columns, fileName) {
  const exportableColumns = columns.filter(
    (column) => column.exportable !== false,
  );
  const header = exportableColumns.map((column) =>
    csvValue(column.label ?? column.header ?? column.key ?? ""),
  );
  const body = rows.map((row, rowIndex) =>
    exportableColumns
      .map((column) =>
        csvValue(
          column.exportValue
            ? column.exportValue(row, rowIndex)
            : getColumnValue(row, column, rowIndex),
        ),
      )
      .join(","),
  );
  const blob = new Blob(["\uFEFF", [header.join(","), ...body].join("\r\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

/**
 * Reusable client-side table.
 * Columns accept `key`, `label`, optional `accessor`, `render`, `searchValue`,
 * `exportValue`, `sortable`, `width`, `align`, and `exportable` properties.
 * Use `type: "photos"` for URL arrays or `type: "switch"` for boolean fields.
 * Switch columns can supply `onChange(row, nextValue)`.
 * Filters accept `key`, `label`, optional `accessor` and `placeholder`, and either
 * `options` for a dropdown or `type: "date"` with an optional `gte`/`lte` operator.
 * `rowActions` accepts `view`, `edit`, and `delete` callbacks that receive a row.
 * `onImport` receives the selected CSV file.
 * Bulk action callbacks receive the selected row objects and selected keys.
 */
function DataTable({
  columns = [],
  data = [],
  title,
  description,
  caption = "Table results",
  loading = false,
  error,
  rowKey = "id",
  searchable = true,
  searchPlaceholder = "Search records...",
  filters = noFilters,
  emptyText = "No records match your search.",
  selectable = true,
  selectedKeys,
  onSelectionChange,
  pageSize: initialPageSize = 10,
  pageSizeOptions = [5, 10, 20, 50],
  onExport,
  exportFileName = "table-export.csv",
  onImport,
  onRefresh,
  showBulkActions = true,
  onActivate,
  onDeactivate,
  toolbarActions,
  rowActions,
  onRowClick,
  showSerialNumber = false,
  className = "",
  tableClassName = "",
}) {
  const [searchValue, setSearchValue] = useState("");
  const [filterValues, setFilterValues] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [sortState, setSortState] = useState({ key: null, direction: "asc" });
  const [internalSelectedKeys, setInternalSelectedKeys] = useState([]);
  const importInputRef = useRef(null);
  const isSelectionControlled = selectedKeys !== undefined;
  const activeSelectedKeys = useMemo(
    () =>
      isSelectionControlled
        ? Array.isArray(selectedKeys)
          ? selectedKeys
          : []
        : internalSelectedKeys,
    [internalSelectedKeys, isSelectionControlled, selectedKeys],
  );
  const selectedSet = useMemo(
    () => new Set(activeSelectedKeys),
    [activeSelectedKeys],
  );
  const sourceIndexByRow = useMemo(
    () => new Map(data.map((row, index) => [row, index])),
    [data],
  );
  const recordsById = useMemo(
    () =>
      new Map(data.map((row, index) => [getRowId(row, rowKey, index), row])),
    [data, rowKey],
  );

  const updateSelection = (nextKeys) => {
    if (!isSelectionControlled) setInternalSelectedKeys(nextKeys);
    onSelectionChange?.(nextKeys);
  };

  const filteredRows = useMemo(() => {
    const normalizedQuery = searchValue.trim().toLocaleLowerCase();
    if (!normalizedQuery && filters.length === 0) return data;
    return data.filter((row, rowIndex) => {
      const matchesFilters = filters.every((filter) =>
        matchesFilter(row, filter, filterValues[filter.key], rowIndex),
      );
      if (!matchesFilters || !normalizedQuery) return matchesFilters;

      return columns.some((column) => {
        if (column.searchable === false) return false;
        const searchValueForColumn = column.searchValue
          ? column.searchValue(row, rowIndex)
          : getColumnValue(row, column, rowIndex);
        return toSearchText(searchValueForColumn)
          .toLocaleLowerCase()
          .includes(normalizedQuery);
      });
    });
  }, [columns, data, filterValues, filters, searchValue]);

  const sortedRows = useMemo(() => {
    if (!sortState.key) return filteredRows;
    const column = columns.find(
      (item) => (item.key ?? item.label) === sortState.key,
    );
    if (!column) return filteredRows;
    return [...filteredRows].sort((left, right) => {
      const result = compareValues(
        getColumnValue(left, column),
        getColumnValue(right, column),
      );
      return sortState.direction === "desc" ? -result : result;
    });
  }, [columns, filteredRows, sortState]);

  const totalCount = sortedRows.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const availableRowActions = standardActions.filter(
    ({ key }) => typeof rowActions?.[key] === "function",
  );
  const showRowActions = availableRowActions.length > 0;
  const tableColumnCount =
    columns.length +
    (selectable ? 1 : 0) +
    (showSerialNumber ? 1 : 0) +
    (showRowActions ? 1 : 0);
  const visiblePage = Math.min(currentPage, totalPages);
  const pageStartIndex = (visiblePage - 1) * pageSize;
  const pageRows = sortedRows.slice(pageStartIndex, pageStartIndex + pageSize);
  const rowIds = pageRows.map((row, index) =>
    getRowId(row, rowKey, sourceIndexByRow.get(row) ?? pageStartIndex + index),
  );
  const allPageSelected =
    rowIds.length > 0 && rowIds.every((id) => selectedSet.has(id));
  const somePageSelected = rowIds.some((id) => selectedSet.has(id));
  const selectedRows = useMemo(() => {
    return activeSelectedKeys
      .map((id) => recordsById.get(id))
      .filter((row) => row !== undefined);
  }, [activeSelectedKeys, recordsById]);

  const handleSearchChange = (value) => {
    setSearchValue(value);
    setCurrentPage(1);
  };

  const handleFilterChange = (key, value) => {
    setFilterValues((current) => ({ ...current, [key]: value }));
    setCurrentPage(1);
  };

  const handleSort = (column) => {
    if (column.sortable === false) return;
    const key = column.key ?? column.label;
    setSortState((current) => ({
      key,
      direction:
        current.key === key && current.direction === "asc" ? "desc" : "asc",
    }));
    setCurrentPage(1);
  };

  const handleSelectPage = () => {
    const nextSelection = new Set(selectedSet);
    if (allPageSelected) rowIds.forEach((id) => nextSelection.delete(id));
    else rowIds.forEach((id) => nextSelection.add(id));
    updateSelection(Array.from(nextSelection));
  };

  const handleSelectRow = (id) => {
    const nextSelection = new Set(selectedSet);
    if (nextSelection.has(id)) nextSelection.delete(id);
    else nextSelection.add(id);
    updateSelection(Array.from(nextSelection));
  };

  const handleExport = () => {
    const exportRows = selectedRows.length ? selectedRows : sortedRows;
    if (onExport) onExport(exportRows, columns);
    else downloadCsv(exportRows, columns, exportFileName);
  };

  const handleImport = (event) => {
    const file = event.currentTarget.files[0];
    event.currentTarget.value = "";
    if (file) onImport?.(file);
  };

  const renderSortIndicator = (column) => {
    if (column.sortable === false) return null;
    const key = column.key ?? column.label;
    if (sortState.key !== key) {
      return (
        <LuChevronsUpDown
          className={cx(dataTableStyles.sortIcon, "opacity-65")}
          aria-hidden="true"
        />
      );
    }
    return sortState.direction === "asc" ? (
      <FiArrowUp className={dataTableStyles.sortIcon} aria-hidden="true" />
    ) : (
      <FiArrowDown className={dataTableStyles.sortIcon} aria-hidden="true" />
    );
  };

  const effectivePageSizeOptions = Array.from(
    new Set([...pageSizeOptions, pageSize]),
  ).sort((left, right) => left - right);

  return (
    <section className={cx("@container", dataTableStyles.panel, className)}>
      {(title || description) && (
        <header className={dataTableStyles.header}>
          {title ? <h2 className={dataTableStyles.title}>{title}</h2> : null}
          {description ? (
            <p className={dataTableStyles.description}>{description}</p>
          ) : null}
        </header>
      )}

      <div className={dataTableStyles.toolbar}>
        {searchable ? (
          <div className={dataTableStyles.search}>
            <Searchbar
              value={searchValue}
              onChange={handleSearchChange}
              placeholder={searchPlaceholder}
              disabled={loading}
            />
          </div>
        ) : null}

        <div className={dataTableStyles.actions}>
          <Button
            size="sm"
            variant="solid"
            className={dataTableStyles.toolbarSolidButton}
            icon={<FiDownload aria-hidden="true" />}
            onClick={handleExport}
            disabled={loading || sortedRows.length === 0}
            aria-label={
              selectedRows.length ? "Export selected rows" : "Export table rows"
            }
          >
            Export
          </Button>
          {onImport && (
            <>
              <input
                ref={importInputRef}
                type="file"
                accept=".csv,text/csv"
                hidden
                onChange={handleImport}
              />
              <TransparentButton
                size="sm"
                className={dataTableStyles.toolbarButton}
                icon={<FiUpload aria-hidden="true" />}
                onClick={() => importInputRef.current?.click()}
                disabled={loading}
              >
                Import
              </TransparentButton>
            </>
          )}
          <Button
            size="sm"
            variant="solid"
            className={dataTableStyles.toolbarSolidButton}
            icon={<FiRefreshCw aria-hidden="true" />}
            onClick={() => onRefresh?.()}
            loading={Boolean(onRefresh) && loading}
            disabled={!onRefresh}
          >
            Refresh
          </Button>
          {showBulkActions && (
            <>
              <TransparentButton
                size="sm"
                className={dataTableStyles.toolbarButton}
                icon={<FiCheck aria-hidden="true" />}
                onClick={() => onActivate?.(selectedRows, activeSelectedKeys)}
                disabled={
                  !selectable || !selectedRows.length || !onActivate || loading
                }
              >
                Activate
              </TransparentButton>
              <TransparentButton
                size="sm"
                className={dataTableStyles.toolbarButton}
                icon={<FiPause aria-hidden="true" />}
                onClick={() => onDeactivate?.(selectedRows, activeSelectedKeys)}
                disabled={
                  !selectable ||
                  !selectedRows.length ||
                  !onDeactivate ||
                  loading
                }
              >
                Deactivate
              </TransparentButton>
            </>
          )}
          {toolbarActions}
        </div>
      </div>

      {filters.length > 0 && (
        <TableFilters
          filters={filters}
          values={filterValues}
          onChange={handleFilterChange}
          disabled={loading}
        />
      )}

      {selectedRows.length > 0 ? (
        <p className={dataTableStyles.selectionSummary} role="status">
          {selectedRows.length} {selectedRows.length === 1 ? "row" : "rows"}{" "}
          selected
        </p>
      ) : null}

      {error ? (
        <p className={dataTableStyles.error} role="alert">
          {error}
        </p>
      ) : null}

      <div
        className={dataTableStyles.scroll}
        role="region"
        aria-label={caption}
        tabIndex={0}
      >
        <table
          className={cx(dataTableStyles.table, tableClassName)}
          aria-busy={loading || undefined}
        >
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              {selectable ? (
                <th
                  scope="col"
                  className={cx(
                    dataTableStyles.headingCell,
                    "w-11 text-center",
                  )}
                >
                  <input
                    type="checkbox"
                    className={cx(
                      checkboxStyles.base,
                      dataTableStyles.checkbox,
                    )}
                    checked={allPageSelected}
                    ref={(element) => {
                      if (element) {
                        element.indeterminate =
                          !allPageSelected && somePageSelected;
                      }
                    }}
                    onChange={handleSelectPage}
                    aria-label="Select all rows on this page"
                    disabled={loading || pageRows.length === 0}
                  />
                </th>
              ) : null}
              {showSerialNumber ? (
                <th
                  scope="col"
                  className={cx(
                    dataTableStyles.headingCell,
                    "w-14 text-center",
                  )}
                >
                  No.
                </th>
              ) : null}
              {columns.map((column) => {
                const sortable = column.sortable !== false;
                const key = column.key ?? column.label;
                const ariaSort =
                  sortState.key !== key
                    ? "none"
                    : sortState.direction === "asc"
                      ? "ascending"
                      : "descending";
                return (
                  <th
                    key={String(key)}
                    scope="col"
                    aria-sort={sortable ? ariaSort : undefined}
                    style={column.width ? { width: column.width } : undefined}
                    className={cx(
                      dataTableStyles.headingCell,
                      column.align && dataTableStyles.alignment[column.align],
                      column.headerClassName,
                    )}
                  >
                    {sortable ? (
                      <button
                        type="button"
                        className={dataTableStyles.sortButton}
                        aria-label={`Sort by ${column.label ?? column.header ?? column.key}${sortState.key === key ? `, currently ${sortState.direction === "asc" ? "ascending" : "descending"}` : ""}`}
                        title={`Sort by ${column.label ?? column.header ?? column.key}`}
                        onClick={() => handleSort(column)}
                      >
                        <span>
                          {column.label ?? column.header ?? column.key}
                        </span>
                        {renderSortIndicator(column)}
                      </button>
                    ) : (
                      (column.label ?? column.header ?? column.key)
                    )}
                  </th>
                );
              })}
              {showRowActions ? (
                <th
                  scope="col"
                  className={cx(
                    dataTableStyles.headingCell,
                    "w-px text-center",
                  )}
                >
                  Actions
                </th>
              ) : null}
            </tr>
          </thead>

          {loading ? (
            <Skeleton
              rows={Math.min(pageSize, 8)}
              columns={tableColumnCount}
              hasSelectionColumn={selectable}
              hasSerialNumber={showSerialNumber}
            />
          ) : pageRows.length === 0 ? (
            <tbody className={dataTableStyles.body}>
              <tr>
                <td
                  colSpan={tableColumnCount}
                  className={dataTableStyles.emptyCell}
                >
                  <EmptyState
                    label={emptyText}
                    className={dataTableStyles.emptyState}
                  />
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody className={dataTableStyles.body}>
              {pageRows.map((row, pageIndex) => {
                const index = pageStartIndex + pageIndex;
                const id = getRowId(
                  row,
                  rowKey,
                  sourceIndexByRow.get(row) ?? index,
                );
                return (
                  <tr
                    key={String(id)}
                    className={cx(
                      dataTableStyles.row,
                      selectedSet.has(id) && dataTableStyles.selectedRow,
                      onRowClick && dataTableStyles.rowClickable,
                    )}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                  >
                    {selectable ? (
                      <td className={cx(dataTableStyles.cell, "text-center")}>
                        <input
                          type="checkbox"
                          className={cx(
                            checkboxStyles.base,
                            dataTableStyles.checkbox,
                          )}
                          checked={selectedSet.has(id)}
                          onChange={() => handleSelectRow(id)}
                          onClick={(event) => event.stopPropagation()}
                          aria-label={`Select row ${String(id)}`}
                        />
                      </td>
                    ) : null}
                    {showSerialNumber ? (
                      <td className={cx(dataTableStyles.cell, "text-center")}>
                        {index + 1}
                      </td>
                    ) : null}
                    {columns.map((column, columnIndex) => {
                      const value = getColumnValue(row, column, index);
                      return (
                        <td
                          key={`${String(column.key ?? column.label)}-${columnIndex}`}
                          className={cx(
                            dataTableStyles.cell,
                            column.align &&
                              dataTableStyles.alignment[column.align],
                            column.cellClassName,
                          )}
                        >
                          {renderCell(column, value, row, index, id)}
                        </td>
                      );
                    })}
                    {showRowActions ? (
                      <td className={dataTableStyles.cell}>
                        <div className="flex items-center justify-center gap-1">
                          {availableRowActions.map(({ key, label, icon }) => (
                            <IconsButton
                              key={key}
                              icon={icon}
                              iconClassName="size-4"
                              ariaLabel={`${label} ${id}`}
                              title={label}
                              className={cx(
                                "size-8! shrink-0 hover:bg-[var(--color-primary-light)]/60",
                                key === "delete"
                                  ? "text-[var(--error)]! hover:bg-[var(--error)]/10!"
                                  : "text-[var(--color-primary)]!",
                              )}
                              onClick={(event) => {
                                event.stopPropagation();
                                rowActions[key](row);
                              }}
                            />
                          ))}
                        </div>
                      </td>
                    ) : null}
                  </tr>
                );
              })}
            </tbody>
          )}
        </table>
      </div>

      <footer className={dataTableStyles.footer}>
        <Pagination
          page={visiblePage}
          totalPages={totalPages}
          totalCount={totalCount}
          pageSize={pageSize}
          pageSizeOptions={effectivePageSizeOptions}
          onPageChange={setCurrentPage}
          onPageSizeChange={(nextPageSize) => {
            setPageSize(nextPageSize);
            setCurrentPage(1);
          }}
        />
      </footer>
    </section>
  );
}

export default DataTable;
