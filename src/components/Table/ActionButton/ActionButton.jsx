import { useId } from "react";
import { FiMoreVertical } from "react-icons/fi";
import IconsButton from "../../ui/Buttons/Button/IconsButton.jsx";

const itemClassName =
  "flex w-full items-center gap-2 rounded-md px-3 py-2 text-start";

/** Each action accepts a key, label, optional icon component, and optional onClick. */
export default function ActionButton({ actions = [], ariaLabel = "Actions" }) {
  const popoverId = useId();

  if (!actions.length) return null;

  return (
    <>
      <IconsButton
        ariaLabel={ariaLabel}
        title={ariaLabel}
        icon={FiMoreVertical}
        iconClassName="size-5"
        className="size-8! hover:bg-[var(--color-primary-light)]/60"
        popoverTarget={popoverId}
        onClick={(event) => event.stopPropagation()}
      />
      <ul
        id={popoverId}
        popover="auto"
        className="inset-auto m-0 mt-1 max-h-72 max-w-[calc(100dvw_-_2rem)] justify-self-end overflow-y-auto rounded-lg border border-[var(--border)] bg-[var(--color-surface)] text-extra-small text-[var(--color-text)] shadow-lg [position-area:block-end_span-inline-start] [position-try-fallbacks:flip-block]"
        onClick={(event) => event.stopPropagation()}
      >
        {actions.map(({ key, label, icon: Icon, onClick }) => {
          const content = (
            <>
              {Icon && (
                <Icon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[var(--color-primary)]"
                />
              )}
              <span className="wrap-anywhere">{label}</span>
            </>
          );

          return (
            <li key={key ?? label}>
              {onClick ? (
                <button
                  type="button"
                  popoverTarget={popoverId}
                  popoverTargetAction="hide"
                  onClick={onClick}
                  className={`${itemClassName} cursor-pointer hover:bg-[var(--color-primary-light)]/60 focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-[var(--focus)]`}
                >
                  {content}
                </button>
              ) : (
                <span className={itemClassName}>{content}</span>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
