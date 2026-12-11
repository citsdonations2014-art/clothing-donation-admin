import { FiLoader } from "react-icons/fi";
import { buttonStyles, cx } from "../../../../utils/styles.js";

function Button({
  children,
  label,
  icon,
  iconPosition = "left",
  size = "md",
  variant = "solid",
  loading = false,
  isLoading = false,
  loadingText,
  disabled = false,
  className = "",
  type = "button",
  ...buttonProps
}) {
  const styles = variant === "outlined" ? buttonStyles.transparent : buttonStyles.solid;
  const isBusy = loading || isLoading;
  const content = isBusy && loadingText ? loadingText : (children ?? label);
  const displayedIcon = isBusy ? <FiLoader className="animate-spin" /> : icon;
  const iconElement = displayedIcon ? (
    <span className={styles.icon} aria-hidden="true">
      {displayedIcon}
    </span>
  ) : null;
  const iconOnRight = iconPosition === "right";

  return (
    <button
      {...buttonProps}
      type={type}
      disabled={disabled || isBusy}
      aria-busy={isBusy || undefined}
      className={cx(
        styles.base,
        styles.size[size] ?? styles.size.md,
        className,
      )}
    >
      {!iconOnRight && iconElement}
      {content}
      {iconOnRight && iconElement}
    </button>
  );
}

export default Button;
