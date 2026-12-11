import { useEffect, useState } from "react";
import { FiCalendar, FiMapPin, FiPackage } from "react-icons/fi";
import { LuShirt, LuWeight } from "react-icons/lu";
import { useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import Breadcrumbs from "@/components/Breadcrumbs/Breadcrumbs.jsx";
import Loader from "@/components/ui/Loader/Loader.jsx";
import {
  formatDateLabel,
  parseDateValue,
} from "@/components/ui/DatePicker/dateUtils.js";
import { formatDonationAmount } from "@/utils/donations.js";
import { getMyDonation } from "../MyDonation/dataFromApi/donations.js";
import CurrentStatus from "./CurrentStatus.jsx";
import DonationTimeline from "./DonationTimeline.jsx";
import { categoryLabels } from "../../utils/staticData.js";

const linkClassName =
  "font-medium text-[var(--color-primary-dark)] underline underline-offset-4";

function DonationSummary({ donation }) {
  const scheduled = parseDateValue(donation.scheduledPickupDate);
  const date = scheduled ?? parseDateValue(donation.preferredPickupDate);
  const categories = donation.categories?.map(
    (category) => categoryLabels[category] ?? category,
  );
  const fields = [
    { label: "Donation ID", value: donation.reference, icon: FiPackage },
    {
      label: scheduled ? "Pickup Date" : "Preferred Pickup Date",
      value: date && (
        <time
          dateTime={
            scheduled
              ? donation.scheduledPickupDate
              : donation.preferredPickupDate
          }
        >
          {formatDateLabel(date)}
        </time>
      ),
      icon: FiCalendar,
    },
    { label: "Pickup Address", value: donation.pickupAddress, icon: FiMapPin },
    { label: "Category", value: categories?.join(", "), icon: LuShirt },
    {
      label: "Quantity / Weight",
      value: formatDonationAmount(donation),
      icon: LuWeight,
    },
  ];

  return (
    <dl
      aria-label="Donation summary"
      className="grid gap-5 rounded-xl border border-[var(--border)]/70 bg-[var(--color-surface)] p-5 @min-[30rem]:grid-cols-2 @min-[48rem]:grid-cols-3 @min-[66rem]:grid-cols-[1fr_1fr_1.6fr_1fr_1fr] @min-[66rem]:gap-4"
    >
      {fields.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="min-w-0 @min-[66rem]:not-first:border-s @min-[66rem]:not-first:border-[var(--border)]/60 @min-[66rem]:not-first:ps-4"
        >
          <dt className="relative ps-13 text-extra-small text-[var(--color-text-secondary)]">
            <span className="absolute start-0 top-0 grid size-10 place-items-center rounded-full bg-[var(--color-primary-light)]/65 text-[var(--color-primary)]">
              <Icon aria-hidden="true" className="size-5" />
            </span>
            {label}
          </dt>
          <dd className="mt-1 ps-13 text-small font-semibold wrap-anywhere">
            {value || "—"}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function TrackedDonation({ reference, userId }) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    getMyDonation(reference, { userId, signal })
      .then((donation) => {
        if (!signal.aborted) setResult({ donation });
      })
      .catch((error) => {
        if (signal.aborted) return;
        setResult({
          error:
            error?.response?.data?.message ||
            "Unable to load donation tracking.",
        });
      });
    return () => controller.abort();
  }, [reference, userId]);

  if (!result) return <Loader label="Loading donation tracking…" showLabel />;
  if (result.error) {
    return (
      <p role="alert" className="text-small text-[var(--error)]">
        {result.error}
      </p>
    );
  }

  return (
    <>
      <DonationSummary donation={result.donation} />
      <div className="grid gap-5 @min-[56rem]:grid-cols-[minmax(0,1fr)_minmax(15rem,0.38fr)]">
        <DonationTimeline donation={result.donation} />
        <CurrentStatus donation={result.donation} />
      </div>
    </>
  );
}

export default function Tracking() {
  const [params] = useSearchParams();
  const reference = params.get("reference")?.trim().toUpperCase();
  const { loginData, sessionChecked } = useSelector((state) => state.auth);
  const user = loginData?.user;
  let content;

  if (!reference) {
    content = (
      <p className="text-small text-[var(--color-text-secondary)]">
        Open a donation from{" "}
        <Link to="/my-donations" className={linkClassName}>
          My Donations
        </Link>{" "}
        to see its tracking.
      </p>
    );
  } else if (user?.role === "donor") {
    content = (
      <TrackedDonation
        key={`${user.id}:${reference}`}
        reference={reference}
        userId={user.id}
      />
    );
  } else if (user) {
    content = (
      <p className="text-small">
        Donation tracking is available to donor accounts.
      </p>
    );
  } else if (sessionChecked) {
    content = (
      <p className="text-small">
        <Link to="/login" className={linkClassName}>
          Sign in
        </Link>{" "}
        to track your donation.
      </p>
    );
  } else {
    content = <Loader label="Checking session…" showLabel />;
  }

  return (
    <div className="@container mx-auto w-full max-w-[100rem] space-y-5 padding-top-lg">
      <Breadcrumbs title="Track Your Donation" />
      {content}
    </div>
  );
}
