import { buttonStyles, cx } from "../../../../utils/styles.js";

const Transparent = ({
  children,
  label,
  icon,
  iconPosition = "left",
  size = "md",
  className = "",
  type = "button",
  ...buttonProps
}) => {
  const content = children ?? label;
  const iconOnRight = iconPosition === "right";
  const iconElement = icon ? (
    <span className={buttonStyles.transparent.icon} aria-hidden="true">
      {icon}
    </span>
  ) : null;

  return (
    <button
      {...buttonProps}
      type={type}
      className={cx(
        buttonStyles.transparent.base,
        buttonStyles.transparent.size[size] ?? buttonStyles.transparent.size.md,
        className,
      )}
    >
      {!iconOnRight && iconElement}
      {content}
      {iconOnRight && iconElement}
    </button>
  );
};

export default Transparent;
