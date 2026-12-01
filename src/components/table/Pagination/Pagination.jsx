import {
  FiChevronLeft,
  FiChevronRight,
  FiChevronsLeft,
  FiChevronsRight,
} from "react-icons/fi";
import Dropdown from "../../ui/Dropdown/Dropdown.jsx";
import { dataTableStyles } from "../../../utils/styles.js";

const getPageItems = (page, totalPages) => {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const firstPage = Math.max(1, Math.min(page - 2, totalPages - 4));
  const lastPage = firstPage + 4;
  const pages = Array.from(
    { length: lastPage - firstPage + 1 },
    (_, index) => firstPage + index,
  );

  return [
    ...(firstPage > 1 ? [1] : []),
    ...(firstPage > 2 ? ["start-gap"] : []),
    ...pages,
    ...(lastPage < totalPages ? ["end-gap", totalPages] : []),
  ];
};

function Pagination({
  page = 1,
  totalPages = 1,
  totalCount = 0,
  pageSize = 10,
  pageSizeOptions = [5, 10, 20, 50],
  onPageChange,
  onPageSizeChange,
}) {
  const safePageCount = Math.max(1, totalPages);
  const safePage = Math.min(Math.max(1, page), safePageCount);
  const firstItem = totalCount === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const lastItem = Math.min(safePage * pageSize, totalCount);

  return (
    <div className={dataTableStyles.pagination}>
      <p className={dataTableStyles.paginationSummary}>
        {totalCount === 0 ? (
          "No records"
        ) : (
          <>
            Showing{" "}
            <strong className={dataTableStyles.selectionSummaryText}>
              {firstItem}
            </strong>
            –
            <strong className={dataTableStyles.selectionSummaryText}>
              {lastItem}
            </strong>{" "}
            of{" "}
            <strong className={dataTableStyles.selectionSummaryText}>
              {totalCount}
            </strong>
          </>
        )}
      </p>

      <div className={dataTableStyles.paginationControls}>
        <div className={dataTableStyles.paginationSizeLabel}>
          <span>Rows per page</span>
          <Dropdown
            aria-label="Rows per page"
            value={pageSize}
            options={pageSizeOptions.map((option) => ({
              label: String(option),
              value: option,
            }))}
            onChange={(option) =>
              onPageSizeChange?.(Number(option?.value))
            }
            fullWidth={false}
            wrapperClassName="!w-fit shrink-0"
            className={dataTableStyles.pageSizeSelect}
            menuPlacement="top"
          />
        </div>

        <nav className={dataTableStyles.paginationPages} aria-label="Table pages">
          <button
            type="button"
            className={dataTableStyles.pageButton}
            aria-label="First page"
            disabled={safePage === 1}
            onClick={() => onPageChange?.(1)}
          >
            <FiChevronsLeft
              className={dataTableStyles.pageButtonIcon}
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            className={dataTableStyles.pageButton}
            aria-label="Previous page"
            disabled={safePage === 1}
            onClick={() => onPageChange?.(safePage - 1)}
          >
            <FiChevronLeft
              className={dataTableStyles.pageButtonIcon}
              aria-hidden="true"
            />
          </button>

          {getPageItems(safePage, safePageCount).map((item) =>
            typeof item === "number" ? (
              <button
                key={item}
                type="button"
                className={dataTableStyles.pageButton}
                aria-label={`Page ${item}`}
                aria-current={item === safePage ? "page" : undefined}
                onClick={() => onPageChange?.(item)}
              >
                {item}
              </button>
            ) : (
              <span
                key={item}
                className={dataTableStyles.paginationEllipsis}
                aria-hidden="true"
              >
                …
              </span>
            ),
          )}

          <button
            type="button"
            className={dataTableStyles.pageButton}
            aria-label="Next page"
            disabled={safePage === safePageCount}
            onClick={() => onPageChange?.(safePage + 1)}
          >
            <FiChevronRight
              className={dataTableStyles.pageButtonIcon}
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            className={dataTableStyles.pageButton}
            aria-label="Last page"
            disabled={safePage === safePageCount}
            onClick={() => onPageChange?.(safePageCount)}
          >
            <FiChevronsRight
              className={dataTableStyles.pageButtonIcon}
              aria-hidden="true"
            />
          </button>
        </nav>
      </div>
    </div>
  );
}

export default Pagination;
