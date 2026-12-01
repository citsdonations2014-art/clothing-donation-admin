import { FiLoader } from "react-icons/fi";
import { cx, loaderStyles } from "../../../utils/styles.js";

function Loader({
  label = "Loading...",
  size = "md",
  fullScreen = false,
  showLabel = false,
  className,
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label || undefined}
      className={cx(
        loaderStyles.container,
        fullScreen && loaderStyles.fullScreen,
        className,
      )}
    >
      <FiLoader
        aria-hidden="true"
        className={cx(
          loaderStyles.icon,
          loaderStyles.size[size] ?? loaderStyles.size.md,
        )}
      />
      {label && (
        <span className={cx(loaderStyles.label, !showLabel && "sr-only")}>
          {label}
        </span>
      )}
    </div>
  );
}

export { Loader };
export default Loader;
