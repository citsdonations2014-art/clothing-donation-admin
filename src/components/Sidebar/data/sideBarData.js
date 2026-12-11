import { FiGift, FiMapPin, FiTruck } from "react-icons/fi";
import { ReactIcons } from "@/utils/icons.js";

const { Dashboard, Donations, Analytics, Users, Settings, Support } =
  ReactIcons;

export const donarItem = [
  { id: "dashboard", to: "/dashboard", label: "Dashboard", icon: Dashboard },
  {
    id: "donations",
    to: "/my-donations",
    label: "My Donations",
    icon: Donations,
  },
  { id: "analytics", to: "/analytics", label: "Tracking", icon: FiMapPin },
  { id: "profile", to: "/profile", label: "Profile", icon: Users },
  { id: "settings", to: "/settings", label: "Settings", icon: Settings },
  { id: "support", to: "/support", label: "Help & Support", icon: Support },
];

export const adminSidebarItems = [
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
  {
    id: "profile",
    to: "/profile",
    label: "Profile",
    icon: Users,
  },
];
