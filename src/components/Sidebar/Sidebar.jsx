import { adminSidebarItems, donarItem } from "./data/sideBarData.js";
import SidebarAccount from "./SidebarAccount.jsx";
import Tabs from "./Tabs.jsx";
import logo from "../../assets/image/png/logo.png";
import sidebarDecoration from "../../assets/image/png/sidebarBottomDecorative.png";

export default function Sidebar({
  user,
  isCheckingSession,
  isSigningOut,
  onLogout,
}) {
  const role = user?.role;
  const isAdmin = role === "admin" || role === "super_admin";
  const items = isAdmin ? adminSidebarItems : donarItem;

  return (
    <aside
      className="flex min-h-0 w-full flex-col border-b border-[var(--border)] bg-[var(--color-surface)] p-4 text-[var(--color-text)] sm:min-h-dvh sm:w-72 sm:flex-[0_0_18rem] sm:border-b-0 sm:border-r sm:px-4 sm:py-6"
      aria-label="Donation platform sidebar"
    >
      <div className="mb-6 flex flex-col items-center justify-center border-b border-[var(--color-primary)]/20 px-3 pb-6 pt-2 sm:mb-8">
        <img
          src={logo}
          alt="Donate Clothes"
          width={1600}
          height={533}
          className="h-auto w-full max-w-48"
        />
      </div>

      <Tabs
        items={items}
        ariaLabel={isAdmin ? "Admin navigation" : "Primary navigation"}
      />

      <footer className="mt-auto flex shrink-0 flex-col gap-4 pt-6 sm:pt-8">
        <img
          src={sidebarDecoration}
          alt=""
          width={1177}
          height={1336}
          className="h-auto w-full max-w-28 self-center sm:max-w-52"
        />
        <SidebarAccount
          user={user}
          isCheckingSession={isCheckingSession}
          isSigningOut={isSigningOut}
          onLogout={onLogout}
        />
      </footer>
    </aside>
  );
}
