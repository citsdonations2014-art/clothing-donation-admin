import { useEffect, useId, useState } from "react";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
import { NavLink, useLocation } from "react-router-dom";

export default function Tabs({ items = [], ariaLabel = "Primary navigation" }) {
  const [openItemId, setOpenItemId] = useState(null);
  const panelId = useId().replaceAll(":", "");
  const { pathname } = useLocation();

  useEffect(() => {
    const activeParent = items.find((item) =>
      item.children?.some(
        (child) =>
          pathname === child.to || pathname.startsWith(`${child.to}/`),
      ),
    );

    setOpenItemId(activeParent?.id ?? null);
  }, [items, pathname]);

  const toggleItem = (itemId) => {
    setOpenItemId((currentId) => (currentId === itemId ? null : itemId));
  };

  return (
    <nav
      className="flex min-h-0 flex-col gap-1 overflow-y-auto"
      aria-label={ariaLabel}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const hasChildren = Boolean(item.children?.length);
        const isOpen = openItemId === item.id;
        const isGroupActive = item.children?.some(
          (child) =>
            pathname === child.to || pathname.startsWith(`${child.to}/`),
        );

        if (hasChildren) {
          const Chevron = isOpen ? FiChevronDown : FiChevronRight;
          const childrenPanelId = `${panelId}-${item.id}`;

          return (
            <div className="w-full" key={item.id}>
              <button
                aria-controls={childrenPanelId}
                aria-expanded={isOpen}
                className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-extra-small transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] ${
                  isGroupActive || isOpen
                    ? "bg-[var(--color-primary-light)] text-[var(--color-primary-dark)]"
                    : "text-[var(--color-primary-dark)] hover:bg-[var(--color-primary-light)]"
                }`}
                onClick={() => toggleItem(item.id)}
                type="button"
              >
                {Icon ? (
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                ) : null}
                <span className="min-w-0 flex-1">{item.label}</span>
                <Chevron className="size-3.5 shrink-0" aria-hidden="true" />
              </button>

              {isOpen ? (
                <div
                  className="ml-3 mt-1 flex flex-col gap-1 border-l border-[var(--color-primary)]/20 pl-3"
                  id={childrenPanelId}
                >
                  {item.children.map((child) => (
                    <NavLink
                      className={({ isActive }) =>
                        `flex min-h-9 items-center rounded-md px-3 py-2 text-left text-extra-small transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] ${
                          isActive
                            ? "bg-[var(--color-primary-light)] font-medium text-[var(--color-primary-dark)]"
                            : "text-[var(--color-text-secondary)] hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary-dark)]"
                        }`
                      }
                      end
                      key={child.id}
                      to={child.to}
                    >
                      <span className="min-w-0 whitespace-normal break-words">
                        {child.label}
                      </span>
                    </NavLink>
                  ))}
                </div>
              ) : null}
            </div>
          );
        }

        return (
          <NavLink
            key={item.id}
            to={item.to}
            end
            className={({ isActive }) =>
              `flex min-h-11 w-full items-center gap-3.5 rounded-xl px-4 py-3 text-left text-extra-small transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] ${
                isActive
                  ? "bg-[var(--color-primary)] font-medium text-[var(--color-surface)] shadow-sm"
                  : "text-[var(--color-primary-dark)] hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary-hover)]"
              }`
            }
          >
            {Icon ? (
              <Icon className="size-5 shrink-0" aria-hidden="true" />
            ) : null}
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
