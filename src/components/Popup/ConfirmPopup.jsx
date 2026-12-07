import { useEffect, useId } from "react";
import { FiX } from "react-icons/fi";
import { Button, IconsButton, TransparentButton } from "@/components/ui";

function ConfirmPopup({
  isOpen = false,
  title,
  description,
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
  onClose,
  closeOnOverlayClick = true,
}) {
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        (onClose ?? onCancel)?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onCancel, onClose]);

  if (!isOpen) return null;

  const handleOverlayClick = (event) => {
    if (closeOnOverlayClick && event.target === event.currentTarget) {
      (onClose ?? onCancel)?.();
    }
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center overflow-y-auto bg-[var(--color-text)]/25 px-4 py-6 backdrop-blur-md sm:px-6"
      onClick={handleOverlayClick}
    >
      <section
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        aria-modal="true"
        className="relative my-auto w-full max-w-lg rounded-lg border border-[var(--color-primary)]/20 bg-[var(--color-surface)] px-6 py-8  sm:px-8 sm:py-8 lg:px-6 lg:py-6"
        role="dialog"
      >
        <IconsButton
          ariaLabel="Close dialog"
          className="!absolute right-5 cursor-pointer top-5 !size-12 !bg-[var(--color-primary-light)] !text-[var(--color-text)] hover:!bg-[var(--color-primary-light)]/70 sm:right-4 sm:top-4 sm:!size-10"
          icon={FiX}
          iconClassName="size-6"
          onClick={onClose ?? onCancel}
        />

        <div>
          <h2
            className="m-0 text-[20px] font-semibold text-[var(--color-primary-dark)]"
            id={titleId}
          >
            {title}
          </h2>
          <p
            className="mb-0 mt-2 max-w-3xl text-small text-[var(--color-text-secondary)] "
            id={descriptionId}
          >
            {description}
          </p>
        </div>

        <div className="mt-6 flex  gap-3 sm:mt-6 flex-row sm:gap-4">
          <TransparentButton
            className="!min-h-10 !rounded-lg !border-2 !border-[var(--color-primary)] !bg-[var(--color-surface)] !px-4 !text-small !font-medium !text-[var(--color-primary)]  sm:!px-6"
            onClick={onCancel ?? onClose}
            size="md"
          >
            {cancelLabel}
          </TransparentButton>
          <Button
            className="!min-h-10 !rounded-lg !px-4 !text-small !font-medium sm:!px-6"
            onClick={onConfirm}
            size="md"
          >
            {confirmLabel}
          </Button>
        </div>
      </section>
    </div>
  );
}

export default ConfirmPopup;
