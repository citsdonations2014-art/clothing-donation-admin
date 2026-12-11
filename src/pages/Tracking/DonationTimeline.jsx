import donationBox from "@/assets/image/png/sidebarBottomDecorative.png";
import { Badge } from "@/components/Table";
import { ReactIcons } from "@/utils/icons.js";
import { cx } from "@/utils/styles.js";
import {
  journeyBadge,
  milestones,
  scheduledStatuses,
} from "../../utils/staticData";

const eventDate = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeZone: "Asia/Kolkata",
});
const eventTime = new Intl.DateTimeFormat("en-IN", {
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});
const { Heart } = ReactIcons;

export default function DonationTimeline({ donation }) {
  const { status, scheduledPickupDate } = donation;
  const statusHistory = donation.statusHistory ?? [];
  const scheduled = statusHistory.findLast(
    (event) =>
      event.status === "pickup_scheduled" ||
      event.status === "pickup_rescheduled",
  );
  const pickedUp = statusHistory.findLast(
    (event) => event.status === "collected",
  );
  const received = statusHistory.findLast(
    (event) => event.status === "received",
  );
  const events = [scheduled, pickedUp, received];
  let currentStep = -1;
  if (received || status === "received") currentStep = 2;
  else if (pickedUp || status === "collected") currentStep = 1;
  else if (
    scheduled ||
    scheduledPickupDate ||
    scheduledStatuses.includes(status)
  )
    currentStep = 0;

  const progress =
    journeyBadge[status] ??
    (currentStep < 0
      ? { label: "Pending", color: "neutral" }
      : { label: "In Progress", color: "success" });

  return (
    <section className="@container min-w-0 rounded-xl border border-[var(--border)]/70 bg-[var(--color-surface)] p-5 sm:p-6">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h2 className="text-body font-semibold">Donation Journey</h2>
        <Badge
          label={progress.label}
          color={progress.color}
          showDot={false}
          compact
        />
      </header>
      <ol
        aria-label="Donation milestones"
        className="mt-7 grid @min-[36rem]:-mx-4 @min-[36rem]:grid-cols-6"
      >
        {milestones.map(({ label, icon: Icon }, index) => {
          const reached = index <= currentStep;
          const current = index === currentStep;
          const at = events[index]?.at;
          const timestamp = Date.parse(at);

          return (
            <li
              key={label}
              aria-current={current ? "step" : undefined}
              className="relative flex min-w-0 items-start gap-3 pb-5 last:pb-0 @min-[36rem]:flex-col @min-[36rem]:items-center @min-[36rem]:gap-2 @min-[36rem]:px-1 @min-[36rem]:pb-0 @min-[36rem]:text-center"
            >
              {index < milestones.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cx(
                    "absolute start-6 top-12 bottom-0 w-0.5 -translate-x-1/2 @min-[36rem]:start-[calc(50%+1.875rem)] @min-[36rem]:end-[calc(-50%+1.875rem)] @min-[36rem]:top-7.5 @min-[36rem]:bottom-auto @min-[36rem]:h-0.5 @min-[36rem]:w-auto @min-[36rem]:translate-x-0",
                    index < currentStep
                      ? "bg-[var(--color-primary)]"
                      : "bg-[var(--border)]",
                  )}
                />
              )}
              <span
                className={cx(
                  "relative grid size-12 shrink-0 place-items-center rounded-full border @min-[36rem]:size-15",
                  reached
                    ? "border-[var(--color-primary)] bg-[var(--color-primary-light)]/45 text-[var(--color-primary-dark)]"
                    : "border-[var(--border)] bg-[var(--color-background)] text-[var(--color-text-secondary)]",
                  current && "bg-[var(--color-primary-light)]",
                )}
              >
                <Icon
                  aria-hidden="true"
                  className="size-5 @min-[36rem]:size-6"
                />
              </span>
              <div className="min-w-0 space-y-1.5">
                <div className="flex items-center gap-2 @min-[36rem]:flex-col">
                  <span
                    aria-hidden="true"
                    className={cx(
                      "grid size-5 shrink-0 place-items-center rounded-full text-extra-small font-medium",
                      reached
                        ? "bg-[var(--color-primary-light)] text-[var(--color-primary-dark)]"
                        : "bg-[var(--disabled-bg)] text-[var(--color-text-secondary)]",
                    )}
                  >
                    {index + 1}
                  </span>
                  <p className="text-small font-medium leading-snug @min-[36rem]:min-h-10 @min-[56rem]:min-h-0">
                    {label}
                  </p>
                </div>
                <p className="text-extra-small text-[var(--color-text-secondary)]">
                  {Number.isFinite(timestamp) ? (
                    <time dateTime={at}>
                      <span className="block">
                        {eventDate.format(timestamp)}
                      </span>
                      <span className="block uppercase">
                        {eventTime.format(timestamp)}
                      </span>
                    </time>
                  ) : reached ? (
                    "Recorded"
                  ) : (
                    "Pending"
                  )}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="mt-7 flex min-h-15 items-center gap-3 overflow-hidden rounded-lg border border-[var(--color-primary)]/15 bg-[var(--color-primary-light)]/30 ps-4 text-[var(--color-primary-dark)]">
        <Heart aria-hidden="true" className="size-6 shrink-0" />
        <p className="flex-1 py-3 pe-4 text-small">
          {currentStep === 2
            ? "Thank you for donating! Your donation has reached the center."
            : "Thank you for donating! You can follow your pickup and receipt updates here."}
        </p>
      </div>
    </section>
  );
}
