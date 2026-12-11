import { badgeStyles, cx } from "../../../utils/styles.js";

/** Semantic color options: success, neutral, primary, and error. */
function Badge({
  label,
  children,
  color = "neutral",
  showDot = true,
  compact = false,
  className = "",
}) {
  const colorClass = badgeStyles.color[color] ?? badgeStyles.color.neutral;

  return (
    <span
      className={cx(
        badgeStyles.base,
        colorClass,
        compact && "rounded-md! px-2! py-0.5! text-extra-small!",
        className,
      )}
    >
      {showDot ? <span className={badgeStyles.dot} aria-hidden="true" /> : null}
      {label ?? children}
    </span>
  );
}

export default Badge;
