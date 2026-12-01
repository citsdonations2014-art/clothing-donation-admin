import { useMemo, useState } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiCheck,
  FiDownload,
  FiRefreshCw,
  FiSlash,
} from "react-icons/fi";
import Button from "../../ui/Buttons/Button/Button.jsx";
import TransparentButton from "../../ui/Buttons/Transparent/Transparent.jsx";
import EmptyState from "../EmptyState/EmptyState.jsx";
import Pagination from "../Pagination/Pagination.jsx";
import Searchbar from "../Search/Searchbar.jsx";
import Skeleton from "../Skeleton/Skeleton.jsx";
import {
  checkboxStyles,
  cx,
  dataTableStyles,
} from "../../../utils/styles.js";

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
  if (
    typeof normalized === "string" &&
    /^[\t\r ]*[=+\-@]/.test(normalized)
  ) {
    normalized = `'${normalized}`;
  }
  return `"${String(normalized).replaceAll('"', '""')}"`;
};

function downloadCsv(rows, columns, fileName) {
  const exportableColumns = columns.filter((column) => column.exportable !== false);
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
  emptyText = "No records match your search.",
  selectable = true,
  selectedKeys,
  onSelectionChange,
  pageSize: initialPageSize = 10,
  pageSizeOptions = [5, 10, 20, 50],
  onExport,
  exportFileName = "table-export.csv",
  onRefresh,
  onActivate,
  onDeactivate,
  toolbarActions,
  onRowClick,
  showSerialNumber = false,
  className = "",
  tableClassName = "",
}) {
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [sortState, setSortState] = useState({ key: null, direction: "asc" });
  const [internalSelectedKeys, setInternalSelectedKeys] = useState([]);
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
    () => new Map(data.map((row, index) => [getRowId(row, rowKey, index), row])),
    [data, rowKey],
  );

  const updateSelection = (nextKeys) => {
    if (!isSelectionControlled) setInternalSelectedKeys(nextKeys);
    onSelectionChange?.(nextKeys);
  };

  const filteredRows = useMemo(() => {
    const normalizedQuery = searchValue.trim().toLocaleLowerCase();
    if (!normalizedQuery) return data;
    return data.filter((row, rowIndex) =>
      columns.some((column) => {
        if (column.searchable === false) return false;
        const searchValueForColumn = column.searchValue
          ? column.searchValue(row, rowIndex)
          : getColumnValue(row, column, rowIndex);
        return toSearchText(searchValueForColumn)
          .toLocaleLowerCase()
          .includes(normalizedQuery);
      }),
    );
  }, [columns, data, searchValue]);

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
  const tableColumnCount =
    columns.length + (selectable ? 1 : 0) + (showSerialNumber ? 1 : 0);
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

  const renderSortIndicator = (column) => {
    if (column.sortable === false) return null;
    const key = column.key ?? column.label;
    if (sortState.key !== key) return null;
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
    <section className={cx(dataTableStyles.panel, className)}>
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
          <TransparentButton
            size="sm"
            icon={<FiDownload aria-hidden="true" />}
            onClick={handleExport}
            disabled={loading || sortedRows.length === 0}
            aria-label={selectedRows.length ? "Export selected rows" : "Export table rows"}
          >
            Export
          </TransparentButton>
          <Button
            size="sm"
            icon={<FiRefreshCw aria-hidden="true" />}
            onClick={() => onRefresh?.()}
            disabled={!onRefresh || loading}
          >
            Refresh
          </Button>
          <Button
            size="sm"
            icon={<FiCheck aria-hidden="true" />}
            onClick={() => onActivate?.(selectedRows, activeSelectedKeys)}
                    disabled={
                      !selectable ||
                      selectedRows.length === 0 ||
                      !onActivate ||
                      loading
                    }
          >
            Activate
          </Button>
          <TransparentButton
            size="sm"
            icon={<FiSlash aria-hidden="true" />}
            onClick={() => onDeactivate?.(selectedRows, activeSelectedKeys)}
                    disabled={
                      !selectable ||
                      selectedRows.length === 0 ||
                      !onDeactivate ||
                      loading
                    }
          >
            Deactivate
          </TransparentButton>
          {toolbarActions}
        </div>
      </div>

      {selectedRows.length > 0 ? (
        <p className={dataTableStyles.selectionSummary} role="status">
          {selectedRows.length} {selectedRows.length === 1 ? "row" : "rows"} selected
        </p>
      ) : null}

      {error ? (
        <p className={dataTableStyles.error} role="alert">
          {error}
        </p>
      ) : null}

      <div className={dataTableStyles.scroll}>
        <table
          className={cx(dataTableStyles.table, tableClassName)}
          aria-busy={loading || undefined}
        >
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              {selectable ? (
                <th scope="col" className={dataTableStyles.selectionHeadingCell}>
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
                <th scope="col" className={dataTableStyles.serialHeadingCell}>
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
                      column.label ?? column.header ?? column.key
                    )}
                  </th>
                );
              })}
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
                      onRowClick && dataTableStyles.rowClickable,
                    )}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                  >
                    {selectable ? (
                      <td className={dataTableStyles.selectionCell}>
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
                      <td className={dataTableStyles.serialCell}>
                        {index + 1}
                      </td>
                    ) : null}
                    {columns.map((column, columnIndex) => {
                      const value = getColumnValue(row, column, index);
                      const cellContent = column.render
                        ? column.render(value, row, index)
                        : value === null || value === undefined || value === ""
                          ? "—"
                          : String(value);
                      return (
                        <td
                          key={`${String(column.key ?? column.label)}-${columnIndex}`}
                          className={cx(
                            dataTableStyles.cell,
                            column.align && dataTableStyles.alignment[column.align],
                            column.cellClassName,
                          )}
                        >
                          {cellContent}
                        </td>
                      );
                    })}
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
