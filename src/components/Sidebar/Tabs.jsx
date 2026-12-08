import { useId, useState } from "react";
import { FiChevronRight } from "react-icons/fi";
import { NavLink, useLocation } from "react-router-dom";

const focusStyles =
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--focus)]";
const rowStyles = `group relative flex min-h-11 w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-small transition-colors motion-reduce:transition-none ${focusStyles}`;
const idleStyles =
  "text-[var(--color-text)] hover:bg-[var(--color-background)] hover:text-[var(--color-primary-dark)]";
const activeStyles =
  "bg-[var(--color-primary-light)] font-semibold text-[var(--color-primary-dark)] before:absolute before:inset-y-3 before:start-1.5 before:w-0.5 before:rounded-full before:bg-[var(--color-primary)]";
const iconStyles = "size-4.5 shrink-0 opacity-75 group-hover:opacity-100";

export default function Tabs({ items = [], ariaLabel = "Primary navigation" }) {
  const [openGroup, setOpenGroup] = useState(null);
  const panelId = useId();
  const { pathname } = useLocation();
  const activeGroup = items.find((item) =>
    item.children?.some(
      (child) => pathname === child.to || pathname.startsWith(`${child.to}/`),
    ),
  );
  const isCurrentSelection =
    openGroup?.pathname === pathname && openGroup.items === items;
  const openItemId = isCurrentSelection ? openGroup.id : activeGroup?.id;

  if (openGroup && !isCurrentSelection) {
    setOpenGroup(null);
  }

  return (
    <nav
      className="flex min-h-0 flex-col gap-1.5 overflow-y-auto"
      aria-label={ariaLabel}
    >
      {items.map((item) => {
        const Icon = item.icon;

        if (item.children?.length) {
          const isOpen = openItemId === item.id;
          const isGroupActive = activeGroup?.id === item.id;
          const childrenPanelId = `${panelId}-${item.id}`;
          const groupStyles = isOpen
            ? "bg-[var(--color-primary-light)]/50 text-[var(--color-primary-dark)]"
            : idleStyles;

          return (
            <div key={item.id}>
              <button
                type="button"
                aria-controls={childrenPanelId}
                aria-expanded={isOpen}
                className={`${rowStyles} ${isGroupActive ? activeStyles : groupStyles}`}
                onClick={() =>
                  setOpenGroup({ items, pathname, id: isOpen ? null : item.id })
                }
              >
                {Icon ? <Icon className={iconStyles} aria-hidden="true" /> : null}
                <span className="min-w-0 flex-1">{item.label}</span>
                <FiChevronRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[var(--color-text-secondary)] transition-transform group-aria-expanded:rotate-90 motion-reduce:transition-none"
                />
              </button>

              <div
                className="ms-6 mt-1 grid gap-1 border-s border-[var(--border)] ps-3"
                hidden={!isOpen}
                id={childrenPanelId}
              >
                {item.children.map((child) => (
                  <NavLink
                    className={({ isActive }) =>
                      `flex min-h-10 items-center rounded-lg px-3 py-2 text-extra-small wrap-break-word transition-colors motion-reduce:transition-none ${focusStyles} ${
                        isActive
                          ? "bg-[var(--color-primary-light)] font-semibold text-[var(--color-primary-dark)]"
                          : idleStyles
                      }`
                    }
                    end
                    key={child.id}
                    to={child.to}
                  >
                    {child.label}
                  </NavLink>
                ))}
              </div>
            </div>
          );
        }

        return (
          <NavLink
            key={item.id}
            to={item.to}
            end
            className={({ isActive }) =>
              `${rowStyles} ${isActive ? activeStyles : idleStyles}`
            }
          >
            {Icon ? <Icon className={iconStyles} aria-hidden="true" /> : null}
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
