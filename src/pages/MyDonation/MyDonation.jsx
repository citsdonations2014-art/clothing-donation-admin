import { useEffect, useMemo, useState } from "react";
import { FiCalendar, FiMapPin } from "react-icons/fi";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumbs from "@/components/Breadcrumbs/Breadcrumbs.jsx";
import { ActionButton, Badge, DataTable } from "@/components/Table";
import PhotoPreview from "@/components/Table/PhotoPreview/PhotoPreview.jsx";
import Loader from "@/components/ui/Loader/Loader.jsx";
import {
  formatDateLabel,
  parseDateValue,
} from "@/components/ui/DatePicker/dateUtils.js";
import { formatDonationAmount } from "@/utils/donations.js";
import AddDonation from "./AddDonation.jsx";
import { donationImageProps, getMyDonations } from "./dataFromApi/donations.js";
import { statuses } from "../../utils/staticData.js";

const emptyRows = [];
const pickupDate = (row) => row.scheduledPickupDate ?? row.preferredPickupDate;
const statusLabel = (status) => statuses[status]?.label ?? status;
const statusOptions = Object.entries(statuses).map(([value, { label }]) => ({
  value,
  label,
}));

function DonationActions({ reference }) {
  const navigate = useNavigate();

  return (
    <ActionButton
      ariaLabel={`Actions for ${reference}`}
      actions={[
        {
          key: "tracking",
          label: "Tracking",
          icon: FiMapPin,
          onClick: () =>
            navigate(`/tracking?${new URLSearchParams({ reference })}`),
        },
      ]}
    />
  );
}

const columns = [
  {
    key: "reference",
    label: "Reference",
    cellClassName: "whitespace-nowrap font-medium",
  },
  { key: "city", label: "City", sortable: false },
  {
    key: "locality",
    label: "Locality",
    sortable: false,
    cellClassName: "min-w-28",
  },
  {
    key: "pickupAddress",
    label: "Pickup Address",
    sortable: false,
    searchValue: (row) => [row.pickupAddress, row.pinCode].filter(Boolean),
    cellClassName: "min-w-40",
    render: (value) => (
      <span className="block max-w-80 wrap-anywhere">{value || "—"}</span>
    ),
  },
  {
    key: "pickupDate",
    label: "Pickup Date",
    sortable: false,
    accessor: pickupDate,
    render(value) {
      const date = parseDateValue(value);
      if (!date) return "—";
      return (
        <span className="flex items-center gap-2 whitespace-nowrap">
          <FiCalendar
            aria-hidden="true"
            className="size-4 shrink-0 text-[var(--color-primary)]"
          />
          <time dateTime={value}>{formatDateLabel(date)}</time>
        </span>
      );
    },
  },
  {
    key: "amount",
    label: "Quantity / Weight",
    accessor: formatDonationAmount,
    sortable: false,
  },
  {
    key: "photoUrls",
    label: "Photos",
    sortable: false,
    searchable: false,
    exportable: false,
    render: (urls) => (
      <PhotoPreview urls={urls} limit={3} getImageProps={donationImageProps} />
    ),
  },
  {
    key: "status",
    label: "Status",
    sortable: false,
    searchValue: (row) => statusLabel(row.status),
    exportValue: (row) => statusLabel(row.status),
    render: (value) => (
      <Badge
        compact
        showDot={false}
        label={statusLabel(value) ?? "—"}
        color={statuses[value]?.color}
      />
    ),
  },
  {
    key: "actions",
    label: "Actions",
    align: "center",
    sortable: false,
    searchable: false,
    exportable: false,
    render: (_, { reference }) => <DonationActions reference={reference} />,
  },
];

function DonationTable({ userId, requestId, onRefresh }) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    getMyDonations({ userId, signal })
      .then((rows) => {
        if (!signal.aborted) setResult({ requestId, rows });
      })
      .catch((error) => {
        if (signal.aborted) return;
        const message = error?.response?.data?.message ?? error?.message;
        setResult({
          requestId,
          error: message || "Unable to load your donations.",
        });
      });

    return () => controller.abort();
  }, [requestId, userId]);

  const rows = result?.rows ?? emptyRows;
  const loading = result?.requestId !== requestId;
  const error = loading ? undefined : result?.error;
  const filters = useMemo(() => {
    const cities = [
      ...new Set(rows.map((row) => row.city).filter(Boolean)),
    ].sort();
    return [
      {
        key: "city",
        label: "City",
        placeholder: "All Cities",
        options: cities,
      },
      {
        key: "status",
        label: "Status",
        placeholder: "All Statuses",
        options: statusOptions,
      },
      {
        key: "pickupDate",
        label: "Pickup Date",
        type: "date",
        accessor: pickupDate,
      },
    ];
  }, [rows]);

  let emptyText = "You haven’t submitted any donations yet.";
  if (error) emptyText = "Donation records are unavailable.";
  else if (rows.length)
    emptyText = "No donations match your search or filters.";

  return (
    <div className="padding-top-lg">
      <DataTable
        caption="My donations"
        columns={columns}
        data={rows}
        rowKey="reference"
        searchPlaceholder="Search by reference, locality, or address…"
        filters={filters}
        loading={loading}
        error={error}
        emptyText={emptyText}
        onRefresh={onRefresh}
        showBulkActions={false}
        exportFileName="my-donations.csv"
      />
    </div>
  );
}

export default function MyDonation() {
  const { loginData, sessionChecked } = useSelector((state) => state.auth);
  const user = loginData?.user;
  const isDonor = user?.role === "donor";
  const [requestId, setRequestId] = useState(0);
  const refresh = () => setRequestId((id) => id + 1);

  return (
    <div className="mx-auto w-full max-w-[100rem] space-y-4 padding-top-lg">
      <Breadcrumbs
        title="My Donations"
        description="Track your clothing donations and pickups."
        actions={
          isDonor && (
            <AddDonation key={user.id} user={user} onCreated={refresh} />
          )
        }
      />
      {isDonor ? (
        <DonationTable
          key={user.id}
          userId={user.id}
          requestId={requestId}
          onRefresh={refresh}
        />
      ) : user ? (
        <p className="text-small text-[var(--color-text-secondary)]">
          My Donations is available to donor accounts.
        </p>
      ) : sessionChecked ? (
        <p className="text-small text-[var(--color-text-secondary)]">
          <Link
            to="/login"
            className="font-medium text-[var(--color-primary-dark)] underline"
          >
            Sign in
          </Link>{" "}
          to view your donations.
        </p>
      ) : (
        <Loader label="Checking session…" showLabel />
      )}
    </div>
  );
}
