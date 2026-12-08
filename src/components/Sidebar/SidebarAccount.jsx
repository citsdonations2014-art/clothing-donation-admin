import { useEffect, useRef } from "react";
import { FiChevronDown, FiLogIn, FiLogOut } from "react-icons/fi";
import { Link } from "react-router-dom";
import ImageFallback from "../ImageFallback/ImageFallback.jsx";
import { TransparentButton } from "../ui/index.js";

const cardStyles =
  "flex min-h-16 items-center gap-3 rounded-xl border border-[var(--color-primary)]/15 bg-[var(--color-primary-light)]/25 px-3 py-2.5 text-[var(--color-text)]";
const interactiveStyles =
  "transition-colors hover:bg-[var(--color-primary-light)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] motion-reduce:transition-none";

export default function SidebarAccount({
  user,
  isCheckingSession,
  isSigningOut,
  onLogout,
}) {
  const detailsRef = useRef(null);
  const summaryRef = useRef(null);

  useEffect(() => {
    const closeOutside = (event) => {
      const details = detailsRef.current;
      if (details?.open && !details.contains(event.target))
        details.open = false;
    };

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  if (!user) {
    return isCheckingSession ? (
      <div className={`${cardStyles} text-small`} role="status">
        Checking session…
      </div>
    ) : (
      <Link
        to="/login"
        className={`${cardStyles} ${interactiveStyles} text-small font-medium`}
      >
        <FiLogIn
          className="size-4.5 shrink-0 text-[var(--color-primary-dark)]"
          aria-hidden="true"
        />
        Sign in
      </Link>
    );
  }

  const name = user.fullName?.trim() || "Account";
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => Array.from(part)[0])
    .join("")
    .toUpperCase();
  const role = user.role?.replaceAll("_", " ");
  const contactDetails = [
    ["Email", user.email],
    ["Mobile", user.mobileNumber],
  ].filter(([, value]) => value);

  const handleEscape = (event) => {
    if (event.key === "Escape" && event.currentTarget.open) {
      event.preventDefault();
      event.currentTarget.open = false;
      summaryRef.current.focus();
    }
  };

  return (
    <details
      className="group relative"
      onKeyDown={handleEscape}
      ref={detailsRef}
    >
      <summary
        className={`${cardStyles} ${interactiveStyles} cursor-pointer list-none group-open:bg-[var(--color-primary-light)]/60 [&::-webkit-details-marker]:hidden`}
        ref={summaryRef}
      >
        <ImageFallback
          src={user.profileImage}
          fallback={initials}
          className="size-10"
        />
        <span className="min-w-0 flex-1 wrap-anywhere">
          <span className="block text-small font-semibold">{name}</span>
          {role && (
            <span className="block text-extra-small text-[var(--color-text-secondary)] capitalize">
              {role}
            </span>
          )}
        </span>
        <FiChevronDown
          className="size-4 shrink-0 text-[var(--color-primary-dark)] transition-transform group-open:rotate-180 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </summary>

      <div className="absolute inset-x-0 bottom-full z-10 mb-2 max-h-[65dvh] overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--color-surface)] p-3 shadow-lg">
        {contactDetails.length > 0 && (
          <dl className="mb-3 space-y-2.5 border-b border-[var(--border)] pb-3">
            {contactDetails.map(([label, value]) => (
              <div key={label}>
                <dt className="text-extra-small text-[var(--color-text-secondary)]">
                  {label}
                </dt>
                <dd className="text-extra-small wrap-anywhere">{value}</dd>
              </div>
            ))}
          </dl>
        )}
        <TransparentButton
          aria-busy={isSigningOut || undefined}
          className="w-full !justify-start !shadow-none"
          disabled={isSigningOut}
          icon={<FiLogOut />}
          onClick={onLogout}
          size="sm"
        >
          {isSigningOut ? "Signing out…" : "Sign out"}
        </TransparentButton>
      </div>
    </details>
  );
}
