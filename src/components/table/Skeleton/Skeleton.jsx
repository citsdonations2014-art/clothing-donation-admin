import { cx, dataTableStyles } from "../../../utils/styles.js";

function Skeleton({
  rows = 6,
  columns = 5,
  hasSelectionColumn = false,
  hasSerialNumber = false,
}) {
  return (
    <tbody className={dataTableStyles.body} aria-hidden="true">
      {Array.from({ length: rows }, (_, rowIndex) => (
        <tr key={`skeleton-row-${rowIndex}`}>
          {Array.from({ length: columns }, (_, columnIndex) => {
            const isSelectionCell = hasSelectionColumn && columnIndex === 0;
            const isSerialCell =
              hasSerialNumber && columnIndex === (hasSelectionColumn ? 1 : 0);

            return (
              <td
                key={`skeleton-cell-${columnIndex}`}
                className={cx(
                  isSelectionCell && dataTableStyles.skeletonSelectionCell,
                  isSerialCell && dataTableStyles.skeletonSerialCell,
                  !isSelectionCell &&
                    !isSerialCell &&
                    dataTableStyles.skeletonCell,
                )}
              >
                <span
                  className={cx(
                    isSelectionCell
                      ? dataTableStyles.skeletonCheckbox
                      : isSerialCell
                        ? dataTableStyles.skeletonNumber
                        : dataTableStyles.skeletonLine,
                    rowIndex % 2 === 0 &&
                      !isSelectionCell &&
                      !isSerialCell &&
                      dataTableStyles.skeletonLineAlternate,
                  )}
                />
              </td>
            );
          })}
        </tr>
      ))}
    </tbody>
  );
}

export default Skeleton;
