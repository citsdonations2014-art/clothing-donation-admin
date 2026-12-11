import { useState } from "react";
import { cx } from "@/utils/styles.js";

export default function ImageFallback({
  src,
  fallback = "U",
  className = "",
  imageClassName = "",
  fallbackClassName = "",
  crossOrigin,
  loading,
}) {
  const [failedSrc, setFailedSrc] = useState(null);

  return (
    <span
      aria-hidden="true"
      className={cx(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--color-primary)] text-small font-semibold text-[var(--color-surface)]",
        className,
      )}
    >
      {src && failedSrc !== src ? (
        <img
          src={src}
          alt=""
          crossOrigin={crossOrigin}
          loading={loading}
          onError={() => setFailedSrc(src)}
          className={cx("size-full object-cover", imageClassName)}
        />
      ) : (
        <span className={cx("leading-none", fallbackClassName)}>
          {fallback}
        </span>
      )}
    </span>
  );
}
