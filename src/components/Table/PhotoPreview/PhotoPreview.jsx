import { FiImage } from "react-icons/fi";
import ImageFallback from "../../ImageFallback/ImageFallback.jsx";

const previewLimit = 2;

export default function PhotoPreview({ urls, limit = previewLimit, getImageProps }) {
  if (!Array.isArray(urls) || urls.length === 0) return "—";

  const remaining = urls.length - limit;
  return (
    <div
      role="img"
      aria-label={`${urls.length} ${urls.length === 1 ? "photo" : "photos"}`}
      className="flex items-center gap-1.5"
    >
      {urls.slice(0, limit).map((url, index) => (
        <ImageFallback
          key={`${url}-${index}`}
          src={url}
          {...getImageProps?.(url)}
          loading="lazy"
          fallback={<FiImage className="size-4" />}
          className="size-9 rounded-md! border border-[var(--border)]/65 bg-[var(--disabled-bg)]! text-[var(--color-text-secondary)]!"
        />
      ))}
      {remaining > 0 && (
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-md bg-[var(--disabled-bg)] font-medium"
        >
          +{remaining}
        </span>
      )}
    </div>
  );
}
