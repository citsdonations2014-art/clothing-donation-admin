import { ReactIcons } from "@/utils/icons.js";
import { IconsButton } from "@/components/ui";
import ConfirmPopup from "@/components/Popup/ConfirmPopup.jsx";
import { useEffect, useRef, useState } from "react";
import ImageFallback from "../ImageFallback/ImageFallback";
const { Bell, User, Password, Logout } = ReactIcons;

function ProfileCard({
  userInitial,
  profileImage,
  userName,
  userEmail,
  onProfileClick,
  onChangePasswordClick,
  onLogout,
}) {
  return (
    <div
      id="profile-menu"
      role="menu"
      aria-label="Profile menu"
      className="absolute right-0 top-full z-50 mt-3 w-64 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--color-surface)] shadow-xl"
    >
      <div className="flex items-center gap-3 border-b border-[var(--border)]/45 px-4 py-3">
        <ImageFallback
          src={profileImage}
          fallback={userInitial}
          className="size-10"
        />
        <div className="min-w-0">
          <p className="m-0 truncate text-small font-semibold text-[var(--color-primary-dark)]">
            {userName}
          </p>
          <p className="m-0 truncate text-xs text-[var(--color-text-secondary)]">
            {userEmail || "No email available"}
          </p>
        </div>
      </div>

      <div className="p-2">
        <button
          type="button"
          role="menuitem"
          onClick={onProfileClick}
          className="flex min-h-10 cursor-pointer w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-extra-small text-[var(--color-primary-dark)]
          "
        >
          <User className="size-4" aria-hidden="true" />
          <span className="my-auto">Profile</span>
        </button>
        <button
          type="button"
          role="menuitem"
          onClick={onChangePasswordClick}
          className="flex min-h-10 cursor-pointer w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-extra-small text-[var(--color-primary-dark)]"
        >
          <Password className="size-4" aria-hidden="true" />
          <span>Change Password</span>
        </button>
      </div>

      <div className="border-t border-[var(--border)]/40 p-2">
        <button
          type="button"
          role="menuitem"
          onClick={onLogout}
          className="flex min-h-10 w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-left text-small text-[var(--error)]"
        >
          <Logout className="size-4" aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}

export default function Header({
  title = "Dashboard",
  subtitle = "Overview of your donation platform",
  userName = "User",
  userEmail = "",
  userInitial = "A",
  profileImage,
  hasNotifications = true,
  onNotificationsClick,
  onProfileClick,
  onChangePasswordClick,
  onLogout,
}) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLogoutPopupOpen, setIsLogoutPopupOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const profileTriggerRef = useRef(null);

  useEffect(() => {
    if (!isProfileOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!profileMenuRef.current?.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsProfileOpen(false);
        profileTriggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isProfileOpen]);

  const runProfileAction = (action) => {
    setIsProfileOpen(false);
    action?.();
  };

  const requestLogout = () => {
    setIsProfileOpen(false);
    setIsLogoutPopupOpen(true);
  };

  const confirmLogout = () => {
    setIsLogoutPopupOpen(false);
    onLogout?.();
  };

  return (
    <>
      <header className="flex w-full flex-col gap-5 shadow-sm bg-[var(--color-surface)] p-4  sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="m-0 text-heading-1 font-semibold text-[var(--color-primary-dark)]">
            {title}
          </h1>
          {subtitle ? (
            <p className="m-0 mt-2 text-body text-[var(--color-text-secondary)]">
              {subtitle}
            </p>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-3 self-end sm:self-start">
          <IconsButton
            icon={Bell}
            aria-label={
              hasNotifications ? "View notifications" : "No new notifications"
            }
            onClick={onNotificationsClick}
            showIndicator={hasNotifications}
          />

          <span className="h-8 w-px bg-[var(--border)]" aria-hidden="true" />

          <div ref={profileMenuRef} className="relative">
            <button
              ref={profileTriggerRef}
              type="button"
              aria-label={`Open profile menu for ${userName}`}
              aria-haspopup="menu"
              aria-expanded={isProfileOpen}
              aria-controls={isProfileOpen ? "profile-menu" : undefined}
              onClick={() => setIsProfileOpen((open) => !open)}
              className="group inline-flex max-w-full items-center cursor-pointer gap-3 rounded-xl p-1.5 text-left"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full">
                <ImageFallback
                  src={profileImage}
                  fallback={userInitial}
                  className="size-10"
                />
              </span>
            </button>

            {isProfileOpen ? (
              <ProfileCard
                userInitial={userInitial}
                profileImage={profileImage}
                userName={userName}
                userEmail={userEmail}
                onProfileClick={() => runProfileAction(onProfileClick)}
                onChangePasswordClick={() =>
                  runProfileAction(onChangePasswordClick)
                }
                onLogout={requestLogout}
              />
            ) : null}
          </div>
        </div>
      </header>

      <ConfirmPopup
        title={"Logout"}
        description={`Are you sure you want to logout of ${userName}?`}
        cancelLabel={"Cancel"}
        confirmLabel={"Logout"}
        isOpen={isLogoutPopupOpen}
        onCancel={() => setIsLogoutPopupOpen(false)}
        onClose={() => setIsLogoutPopupOpen(false)}
        onConfirm={confirmLogout}
      />
    </>
  );
}
