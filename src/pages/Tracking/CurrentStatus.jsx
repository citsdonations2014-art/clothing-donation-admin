import trackingImage from "@/assets/image/png/tracking.png";
import {
  formatDateLabel,
  parseDateValue,
} from "@/components/ui/DatePicker/dateUtils.js";
import {
  scheduledStatuses,
  statusDescriptions,
  statuses,
  trackingStatusLabels,
} from "@/utils/staticData.js";
import { cx } from "@/utils/styles.js";

const updateDate = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export default function CurrentStatus({ donation }) {
  const { status, statusHistory, scheduledPickupDate } = donation;
  const statusInfo = statuses[status];
  const label = trackingStatusLabels[status] ?? statusInfo?.label ?? status;
  const isIssue = statusInfo?.color === "error";
  const latestUpdate = statusHistory?.findLast(
    (event) => event.status === status,
  );
  const timestamp = Date.parse(latestUpdate?.at);
  const pickupDate =
    status !== "pickup_failed" &&
    scheduledStatuses.includes(status) &&
    parseDateValue(scheduledPickupDate);
  const hasUpdateDate = Number.isFinite(timestamp);

  return (
    <section className="flex min-w-0 flex-col gap-4 rounded-xl border border-[var(--border)]/70 bg-[var(--color-surface)] p-5 sm:p-6">
      <header className="flex items-start justify-between gap-3">
        <img
          src={trackingImage}
          alt=""
          width={100}
          height={100}
          decoding="async"
          className="h-auto w-24 max-w-[36%] shrink-0"
        />
      </header>

      <div className="space-y-1.5">
        <p
          className={cx(
            "text-heading-3 font-semibold wrap-anywhere",
            isIssue
              ? "text-[var(--error)]"
              : "text-[var(--color-primary-dark)]",
          )}
        >
          {label}
        </p>
        {statusDescriptions[status] && (
          <p className="text-small text-[var(--color-text-secondary)]">
            {statusDescriptions[status]}
          </p>
        )}
      </div>

      {(pickupDate || hasUpdateDate || latestUpdate?.donorRemark) && (
        <dl className="divide-y divide-[var(--border)]/65 border-t border-[var(--border)]/65">
          {pickupDate && (
            <div className="py-3 last:pb-0">
              <dt className="text-extra-small text-[var(--color-text-secondary)]">
                Scheduled pickup
              </dt>
              <dd className="mt-1 text-small font-semibold text-[var(--color-primary-dark)]">
                <time dateTime={scheduledPickupDate}>
                  {formatDateLabel(pickupDate)}
                </time>
              </dd>
            </div>
          )}
          {hasUpdateDate && (
            <div className="py-3 last:pb-0">
              <dt className="text-extra-small text-[var(--color-text-secondary)]">
                Last updated
              </dt>
              <dd className="mt-1 text-small font-medium">
                <time dateTime={latestUpdate.at}>
                  {updateDate.format(timestamp)}
                </time>
              </dd>
            </div>
          )}
          {latestUpdate?.donorRemark && (
            <div className="py-3 last:pb-0">
              <dt className="text-extra-small text-[var(--color-text-secondary)]">
                Note from the team
              </dt>
              <dd className="mt-1 text-small wrap-anywhere">
                {latestUpdate.donorRemark}
              </dd>
            </div>
          )}
        </dl>
      )}
    </section>
  );
}
