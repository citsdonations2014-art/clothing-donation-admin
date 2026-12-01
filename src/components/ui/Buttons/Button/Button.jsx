import { FiLoader } from "react-icons/fi";
import { buttonStyles, cx } from "../../../../utils/styles.js";

function Button({
  children,
  label,
  icon,
  iconPosition = "left",
  size = "md",
  loading = false,
  isLoading = false,
  loadingText,
  disabled = false,
  className = "",
  type = "button",
  ...buttonProps
}) {
  const isBusy = loading || isLoading;
  const content = isBusy && loadingText ? loadingText : (children ?? label);
  const displayedIcon = isBusy ? <FiLoader className="animate-spin" /> : icon;
  const iconElement = displayedIcon ? (
    <span className={buttonStyles.solid.icon} aria-hidden="true">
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
        buttonStyles.solid.base,
        buttonStyles.solid.size[size] ?? buttonStyles.solid.size.md,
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
