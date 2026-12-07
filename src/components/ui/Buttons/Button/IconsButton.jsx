import { cx } from "../../../../utils/styles.js";

export default function IconsButton({
  icon: Icon,
  ariaLabel,
  onClick,
  showIndicator = false,
  iconClassName = "size-6",
  className = "",
  type = "button",
  ...buttonProps
}) {
  return (
    <button
      {...buttonProps}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      className={cx(
        "relative inline-flex size-10 items-center justify-center rounded-full text-[var(--color-text-secondary)] transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]",
        className,
      )}
    >
      {Icon ? <Icon className={iconClassName} aria-hidden="true" /> : null}
      {showIndicator ? (
        <span
          className="absolute right-2 top-2 size-2.5 rounded-full border-2 border-[var(--color-surface)] bg-[var(--error)]"
          aria-hidden="true"
        />
      ) : null}
    </button>
  );
}
