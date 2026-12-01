import { FiLoader } from "react-icons/fi";
import { buttonStyles, cx } from "../../../../utils/styles.js";

const TransparentGreen = ({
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
}) => {
  const showLoading = loading || isLoading;
  const content = showLoading && loadingText ? loadingText : (children ?? label);
  const iconOnRight = iconPosition === "right";
  let leadingElement = null;

  if (showLoading) {
    leadingElement = (
      <span className={buttonStyles.transparentGreen.icon} aria-hidden="true">
        <FiLoader className="animate-spin" />
      </span>
    );
  } else if (icon) {
    leadingElement = (
      <span className={buttonStyles.transparentGreen.icon} aria-hidden="true">
        {icon}
      </span>
    );
  }

  return (
    <button
      {...buttonProps}
      type={type}
      disabled={disabled || showLoading}
      aria-busy={showLoading || undefined}
      className={cx(
        buttonStyles.transparentGreen.base,
        buttonStyles.transparentGreen.size[size] ??
          buttonStyles.transparentGreen.size.md,
        className,
      )}
    >
      {!iconOnRight && leadingElement}
      {content}
      {iconOnRight && leadingElement}
    </button>
  );
};

export default TransparentGreen;
