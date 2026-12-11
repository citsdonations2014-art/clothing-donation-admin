import { FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { cx } from "@/utils/styles.js";

export default function Breadcrumbs({
  items = [],
  title,
  description,
  actions,
  className,
}) {
  return (
    <header className={cx("min-w-0 space-y-3", className)}>
      {items.length > 0 && (
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-extra-small">
            {items.map(({ label, to }, index) => {
              const isCurrent = index === items.length - 1;

              return (
                <li key={to ?? label} className="flex min-w-0 items-center gap-2">
                  {index > 0 && (
                    <FiChevronRight
                      aria-hidden="true"
                      className="size-3 shrink-0 text-[var(--color-primary)] rtl:rotate-180"
                    />
                  )}
                  {to && !isCurrent ? (
                    <Link
                      to={to}
                      className="rounded-sm text-[var(--color-text-secondary)] underline-offset-4 wrap-anywhere hover:text-[var(--color-primary-dark)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
                    >
                      {label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isCurrent ? "page" : undefined}
                      className={cx(
                        "wrap-anywhere",
                        isCurrent
                          ? "font-semibold text-[var(--color-primary-dark)]"
                          : "text-[var(--color-text-secondary)]",
                      )}
                    >
                      {label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      {(title || description || actions) && (
        <div className="flex flex-wrap items-center justify-end gap-3">
          {(title || description) && (
            <div className="me-auto min-w-0 space-y-1">
              {title && (
                <h1 className="text-heading-3 font-semibold tracking-tight wrap-anywhere">
                  {title}
                </h1>
              )}
              {description && (
                <p className="text-small text-[var(--color-text-secondary)] wrap-anywhere">
                  {description}
                </p>
              )}
            </div>
          )}
          {actions}
        </div>
      )}
    </header>
  );
}
