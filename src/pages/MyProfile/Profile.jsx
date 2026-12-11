import { useId, useState } from "react";
import {
  FiCalendar,
  FiEdit2,
  FiLock,
  FiMail,
  FiPhone,
  FiShield,
  FiUser,
} from "react-icons/fi";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Breadcrumbs from "@/components/Breadcrumbs/Breadcrumbs.jsx";
import ImageFallback from "@/components/ImageFallback/ImageFallback.jsx";
import PopupOverlay from "@/components/Popup/PopupOverlay.jsx";
import Badge from "@/components/Table/Badge/Badge.jsx";
import { IconsButton, TransparentButton } from "@/components/ui";
import ChangePassword from "./ChangePassword.jsx";
import EditProfile from "./EditProfile.jsx";

const unavailable = "—";
const memberDate = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" });

export default function Profile() {
  const { loginData, sessionChecked, isChangingPassword, isUpdatingProfile } =
    useSelector((state) => state.auth);
  const popupId = useId();
  const headingId = `${popupId}-heading`;
  const [activePopup, setActivePopup] = useState(null);
  const isEditing = activePopup === "edit-profile";

  const openPopup = (event, popup) => {
    event.currentTarget.focus();
    setActivePopup(popup);
  };
  const closePopup = () => setActivePopup(null);

  const user = loginData?.user;
  const name = user?.fullName?.trim();
  const initials = name
    ?.split(/\s+/)
    .slice(0, 2)
    .map((part) => Array.from(part)[0])
    .join("")
    .toUpperCase();
  const role = user?.role?.replaceAll("_", " ");
  const joinedAt = user?.createdAt ? new Date(user.createdAt) : null;
  const joinedLabel =
    joinedAt && Number.isFinite(joinedAt.getTime())
      ? memberDate.format(joinedAt)
      : unavailable;

  const accountDetails = [
    { label: "Email", icon: FiMail, value: user?.email ?? unavailable },
    {
      label: "Phone Number",
      icon: FiPhone,
      value: user?.mobileNumber ?? unavailable,
    },
    { label: "Member Since", icon: FiCalendar, value: joinedLabel },
    {
      label: "Account Status",
      icon: FiShield,
      value: <Badge color="success">Active</Badge>,
    },
  ];

  return (
    <div className="w-full py-3 sm:py-8 lg:py-10">
      <Breadcrumbs
        items={[]}
        title=""
        description=""
        actions={
          user && (
            <TransparentButton
              aria-controls={popupId}
              aria-haspopup="dialog"
              className="shrink-0"
              icon={<FiLock />}
              onClick={(event) => openPopup(event, "change-password")}
            >
              Change Password
            </TransparentButton>
          )
        }
        className="me-[max(0px,calc((100%_-_var(--container-4xl))_/_2))] mb-5 sm:mb-7"
      />

      <section
        aria-labelledby="profile-name"
        className="@container mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[var(--border)]/75 bg-[var(--color-surface)] shadow-sm"
      >
        <header className="relative isolate p-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 overflow-hidden rounded-xl bg-linear-to-br from-[var(--color-primary-light)] via-[var(--color-surface)] to-[var(--color-primary-light)] before:absolute before:-end-8 before:-top-24 before:h-56 before:w-2/3 before:rotate-12 before:rounded-full before:bg-[var(--color-primary)]/20 before:blur-sm"
          />
          <div className="relative flex items-center gap-4 rounded-xl bg-linear-to-br from-[var(--color-surface)]/70 to-[var(--color-surface)]/30 p-3 text-[var(--color-primary-dark)] shadow-sm inset-ring-1 inset-ring-[var(--color-surface)]/85 backdrop-blur-md @min-[27rem]:gap-6 @min-[27rem]:p-6">
            <ImageFallback
              src={user?.profileImage}
              fallback={initials || <FiUser className="size-7" />}
              className="size-16 border border-[var(--color-primary)]/20 bg-[var(--color-surface)]! text-heading-3! text-[var(--color-primary-dark)]! shadow-sm ring-4 ring-[var(--color-primary)]/10 @min-[27rem]:size-22"
            />
            <div className="min-w-0 space-y-2">
              <h2
                id="profile-name"
                className="text-heading-3 font-semibold wrap-anywhere"
              >
                {name || "Your account"}
              </h2>
              {role && (
                <Badge
                  color="success"
                  className="capitalize"
                  label={role}
                  showDot={false}
                />
              )}
              {!user &&
                (sessionChecked ? (
                  <Link
                    to="/login"
                    className="inline-block text-small font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                  >
                    Sign in to view your profile
                  </Link>
                ) : (
                  <p
                    className="text-small text-[var(--color-primary-hover)]"
                    role="status"
                  >
                    Checking session…
                  </p>
                ))}
            </div>
            {user && (
              <IconsButton
                aria-controls={popupId}
                aria-haspopup="dialog"
                ariaLabel="Edit profile"
                className="ms-auto shrink-0 self-start text-[var(--color-primary-dark)]! hover:bg-[var(--color-primary)]/10"
                icon={FiEdit2}
                iconClassName="size-5"
                onClick={(event) => openPopup(event, "edit-profile")}
                title="Edit profile"
              />
            )}
          </div>
        </header>

        {user && (
          <dl className="grid gap-px border-t border-[var(--border)]/60 bg-[var(--border)]/60 @min-[34rem]:grid-cols-2">
            {accountDetails.map(({ label, icon: Icon, value }) => (
              <div
                key={label}
                className="relative min-w-0 bg-[var(--color-surface)] py-4 ps-18 pe-5 @min-[34rem]:py-6 @min-[34rem]:ps-22 @min-[34rem]:pe-8"
              >
                <dt className="text-extra-small font-medium text-[var(--color-text-secondary)]">
                  <span
                    aria-hidden="true"
                    className="absolute start-5 top-4 grid size-9 place-items-center rounded-lg bg-[var(--color-primary-light)]/65 text-[var(--color-primary-dark)] @min-[34rem]:start-8 @min-[34rem]:top-6"
                  >
                    <Icon className="size-4.5" />
                  </span>
                  {label}
                </dt>
                <dd className="mt-1 text-small font-semibold wrap-anywhere">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      {user && (
        <PopupOverlay
          id={popupId}
          headingId={headingId}
          isOpen={activePopup !== null}
          onClose={closePopup}
          closeLabel={isEditing ? "Close edit profile" : "Close change password"}
          closeDisabled={isEditing ? isUpdatingProfile : isChangingPassword}
        >
          {isEditing ? (
            <EditProfile user={user} headingId={headingId} onClose={closePopup} />
          ) : (
            <ChangePassword inDialog headingId={headingId} />
          )}
        </PopupOverlay>
      )}
    </div>
  );
}
