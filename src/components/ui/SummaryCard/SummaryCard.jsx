import { cx, summaryCardStyles } from "../../../utils/styles.js";

function SummaryCard({
  color = "var(--color-primary)",
  icon,
  title,
  number,
  value,
  description,
  className = "",
}) {
  const displayedValue = value ?? number;

  return (
    <article className={cx(summaryCardStyles.card, className)}>
      <div className={summaryCardStyles.header}>
        {title && <h3 className={summaryCardStyles.title}>{title}</h3>}

        {icon && (
          <div
            aria-hidden="true"
            style={{ backgroundColor: color }}
            className={summaryCardStyles.iconWrapper}
          >
            <span className={summaryCardStyles.icon}>{icon}</span>
          </div>
        )}
      </div>

      {displayedValue != null && (
        <p className={summaryCardStyles.value}>{displayedValue}</p>
      )}

      {description && (
        <p className={summaryCardStyles.description}>{description}</p>
      )}
    </article>
  );
}

export { SummaryCard };
export default SummaryCard;
