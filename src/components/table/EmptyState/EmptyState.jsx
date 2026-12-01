import emptyImage from "../../../assets/image/png/empty.png";
import { cx, emptyStateStyles } from "../../../utils/styles.js";

function EmptyState({ label = "No data available", className }) {
  return (
    <div className={cx(emptyStateStyles.container, className)}>
      <img
        src={emptyImage}
        alt=""
        aria-hidden="true"
        className={emptyStateStyles.image}
      />
      <p className={emptyStateStyles.label}>{label}</p>
    </div>
  );
}

export { EmptyState };
export default EmptyState;
