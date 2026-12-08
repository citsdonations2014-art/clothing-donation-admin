import { FiGift, FiMapPin, FiTruck } from "react-icons/fi";
import { ReactIcons } from "@/utils/icons.js";
import SidebarAccount from "./SidebarAccount.jsx";
import Tabs from "./Tabs.jsx";
import logo from "../../assets/image/png/logo.png";
import sidebarDecoration from "../../assets/image/png/sidebarBottomDecorative.png";

const { Dashboard, Donations, Analytics, Users, Settings, Support } =
  ReactIcons;

const sidebarItems = [
  { id: "dashboard", to: "/dashboard", label: "Dashboard", icon: Dashboard },
  { id: "donations", to: "/donations", label: "My Donations", icon: Donations },
  { id: "analytics", to: "/analytics", label: "Tracking", icon: FiMapPin },
  { id: "users", to: "/users", label: "Users", icon: Users },
  { id: "settings", to: "/settings", label: "Settings", icon: Settings },
  { id: "support", to: "/support", label: "Help & Support", icon: Support },
];

const adminSidebarItems = [
  {
    id: "dashboard",
    to: "/dashboard",
    label: "Dashboard",
    icon: Dashboard,
  },
  {
    id: "donations",
    label: "Donations",
    icon: Donations,
    children: [
      {
        id: "donation-requests",
        to: "/donations/requests",
        label: "Donation Request Management",
      },
      {
        id: "donor-accounts",
        to: "/donations/donors",
        label: "Donor Account Management",
      },
      {
        id: "contributions-payments",
        to: "/donations/contributions",
        label: "Contribution and Payment Management",
      },
    ],
  },
  {
    id: "operations",
    label: "Operations",
    icon: FiTruck,
    children: [
      {
        id: "service-areas",
        to: "/operations/service-areas",
        label: "City and Pickup Service Area Management",
      },
      {
        id: "pickup-management",
        to: "/operations/pickups",
        label: "Pickup Management",
      },
      {
        id: "clothing-inspection",
        to: "/operations/inspection",
        label: "Clothing Inspection and Sorting",
      },
      {
        id: "washing-packaging",
        to: "/operations/processing",
        label: "Washing and Packaging Management",
      },
    ],
  },
  {
    id: "distribution",
    label: "Distribution",
    icon: FiGift,
    children: [
      {
        id: "ngo-management",
        to: "/distribution/organizations",
        label: "NGO and Orphanage Management",
      },
      {
        id: "distribution-management",
        to: "/distribution/donations",
        label: "Donation Distribution Management",
      },
      {
        id: "recycling-vendors",
        to: "/distribution/recycling",
        label: "Recycling and Vendor Management",
      },
    ],
  },
  {
    id: "users-access",
    label: "Users & Access",
    icon: Users,
    children: [
      {
        id: "staff-management",
        to: "/users/staff",
        label: "Staff Management",
      },
      {
        id: "roles-permissions",
        to: "/users/roles",
        label: "User Roles and Permissions",
      },
    ],
  },
  {
    id: "website-content",
    to: "/website-content",
    label: "Website Content Management",
    icon: Settings,
  },
  {
    id: "reports-analytics",
    to: "/reports-analytics",
    label: "Reports and Analytics",
    icon: Analytics,
  },
];

export default function Sidebar({
  user,
  isCheckingSession,
  isSigningOut,
  onLogout,
}) {
  const role = user?.role;
  const isAdmin = role === "admin" || role === "super_admin";
  const items = isAdmin ? adminSidebarItems : sidebarItems;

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
          className="h-auto w-full max-w-56 sm:max-w-60"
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
