import { ReactIcons } from "./icons.js";

export const statuses = {
  submitted: { label: "Submitted", color: "neutral" },
  approved: { label: "Approved", color: "success" },
  rejected: { label: "Rejected", color: "error" },
  pickup_scheduled: { label: "Scheduled", color: "neutral" },
  pickup_assigned: { label: "Assigned", color: "neutral" },
  on_the_way: { label: "On the way", color: "neutral" },
  pickup_failed: { label: "Pickup failed", color: "error" },
  pickup_rescheduled: { label: "Rescheduled", color: "neutral" },
  collected: { label: "Collected", color: "success" },
  received: { label: "Received", color: "success" },
};

export const statusDescriptions = {
  submitted: "Your donation is awaiting review.",
  approved: "Your donation is approved and awaiting a pickup date.",
  rejected: "The team could not accept this donation.",
  pickup_scheduled: "A pickup date has been confirmed.",
  pickup_assigned: "The pickup team has been assigned to your donation.",
  on_the_way: "The pickup team is on the way to your address.",
  pickup_failed:
    "The pickup could not be completed. The team can reschedule it.",
  pickup_rescheduled: "Your pickup date has been updated.",
  collected: "The pickup team has collected your donation.",
  received: "The donation center has confirmed receipt.",
};

export const categoryLabels = {
  men: "Men",
  women: "Women",
  kids: "Kids",
  mixed: "Mixed",
};

export const trackingStatusLabels = {
  collected: "Picked Up",
  received: "Received at Center",
};

export const milestones = [
  { label: "Scheduled", icon: ReactIcons.PackageCheck },
  { label: "Picked Up", icon: ReactIcons.Truck },
  { label: "Received at Center", icon: ReactIcons.Warehouse },
  { label: "Sorting Completed", icon: ReactIcons.Shirt },
  { label: "Ready for Distribution", icon: ReactIcons.Gift },
  { label: "Distributed", icon: ReactIcons.Users },
];

export const scheduledStatuses = [
  "pickup_scheduled",
  "pickup_assigned",
  "pickup_rescheduled",
  "on_the_way",
  "pickup_failed",
];
export const journeyBadge = {
  rejected: { label: "Rejected", color: "error" },
  pickup_failed: { label: "Pickup Failed", color: "error" },
  received: { label: "Received", color: "success" },
};
