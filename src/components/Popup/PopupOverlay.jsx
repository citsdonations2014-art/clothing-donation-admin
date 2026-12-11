import { useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";
import IconsButton from "../ui/Buttons/Button/IconsButton.jsx";

export default function PopupOverlay({
  id,
  headingId,
  isOpen,
  onClose,
  closeLabel = "Close popup",
  closeDisabled = false,
  maxWidthClassName = "max-w-md",
  className = "",
  children,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      id={id}
      ref={dialogRef}
      aria-labelledby={headingId}
      className={`fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] ${maxWidthClassName} overflow-y-auto overscroll-contain rounded-2xl border border-[var(--border)] bg-[var(--color-surface)] p-5 text-[var(--color-text)] shadow-xl backdrop:bg-[var(--color-text)]/40 sm:p-7 [html:has(&:modal)]:overflow-hidden ${className}`}
      onCancel={(event) => {
        event.preventDefault();
        if (!closeDisabled) onClose();
      }}
      onClose={(event) => {
        if (isOpen && !event.currentTarget.open) onClose();
      }}
    >
      <IconsButton
        ariaLabel={closeLabel}
        className="absolute! end-2 top-2 hover:bg-[var(--color-background)] disabled:opacity-50 sm:end-3 sm:top-3"
        disabled={closeDisabled}
        icon={FiX}
        iconClassName="size-5"
        onClick={onClose}
      />
      {isOpen && children}
    </dialog>
  );
}
