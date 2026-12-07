import { ReactIcons } from "@/utils/icons.js";
import Tabs from "./Tabs.jsx";
import logo from "../../assets/image/png/logo.png";

const { Dashboard, Donations, Analytics, Users, Settings, Support } =
  ReactIcons;

const sidebarItems = [
  { id: "dashboard", to: "/dashboard", label: "Dashboard", icon: Dashboard },
  { id: "donations", to: "/donations", label: "My Donations", icon: Donations },
  { id: "analytics", to: "/analytics", label: "Tracking", icon: Analytics },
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
    icon: Donations,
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
    icon: Donations,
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

export default function Sidebar({ role }) {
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
          className="h-24 w-32 object-contain"
        />
        <p className="m-0 mt-2 text-heading-3 font-semibold text-[var(--color-primary-dark)]">
          Donate Clothes
        </p>
      </div>

      <Tabs
        items={items}
        ariaLabel={isAdmin ? "Admin navigation" : "Primary navigation"}
      />
    </aside>
  );
}
