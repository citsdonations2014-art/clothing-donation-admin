import { useEffect, useId, useRef, useState } from "react";
import { FiUploadCloud, FiX } from "react-icons/fi";
import IconsButton from "@/components/ui/Buttons/Button/IconsButton.jsx";
import { imageUploadStyles } from "@/utils/styles.js";

const acceptedTypes = ["image/jpeg", "image/png", "image/webp"];
const maxFileSize = 5 * 1024 * 1024;

function UploadPreview({ file, onRemove, disabled }) {
  const imageRef = useRef(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    imageRef.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  return (
    <li className={imageUploadStyles.preview}>
      <img ref={imageRef} className="size-full object-cover" alt={file.name} />
      <IconsButton
        icon={FiX}
        iconClassName="size-4"
        ariaLabel={`Remove ${file.name}`}
        className={imageUploadStyles.removeButton}
        onClick={onRemove}
        disabled={disabled}
      />
    </li>
  );
}

export default function ImageUpload({
  label = "Photos",
  files = [],
  onChange,
  maxFiles = 5,
  disabled = false,
  error,
}) {
  const id = useId();
  const [selectionError, setSelectionError] = useState("");
  const message = selectionError || error;

  const selectPhotos = (event) => {
    const selected = Array.from(event.currentTarget.files ?? []);
    event.currentTarget.value = "";
    if (selected.length === 0) return;

    if (files.length + selected.length > maxFiles) {
      setSelectionError(`Choose up to ${maxFiles} photos.`);
    } else if (selected.some((file) => file.size === 0 || (file.type && !acceptedTypes.includes(file.type)))) {
      setSelectionError("Choose valid JPEG, PNG, or WebP images.");
    } else if (selected.some((file) => file.size > maxFileSize)) {
      setSelectionError("Each photo must be 5 MB or smaller.");
    } else {
      setSelectionError("");
      onChange([...files, ...selected]);
    }
  };

  const removePhoto = (index) => {
    setSelectionError("");
    onChange(files.filter((_, position) => position !== index));
  };

  return (
    <div className="grid min-w-0 gap-2">
      <p className="text-small font-medium" id={`${id}-label`}>{label}</p>
      <div>
        <input
          id={id}
          className="peer sr-only"
          type="file"
          accept={acceptedTypes.join(",")}
          multiple
          disabled={disabled || files.length >= maxFiles}
          aria-labelledby={`${id}-label`}
          aria-describedby={message ? `${id}-help ${id}-error` : `${id}-help`}
          aria-invalid={Boolean(message) || undefined}
          onChange={selectPhotos}
        />
        <label htmlFor={id} className={imageUploadStyles.picker}>
          <FiUploadCloud className="size-4" aria-hidden="true" />
          Choose photos
        </label>
      </div>
      <p className="text-extra-small text-[var(--color-text-secondary)]" id={`${id}-help`}>
        Up to {maxFiles} JPEG, PNG, or WebP photos, 5 MB each.
      </p>
      {files.length > 0 && (
        <ul className="flex flex-wrap gap-2.5" aria-label="Selected photos">
          {files.map((file, index) => (
            <UploadPreview
              key={`${file.name}-${file.lastModified}-${index}`}
              file={file}
              onRemove={() => removePhoto(index)}
              disabled={disabled}
            />
          ))}
        </ul>
      )}
      {message && (
        <p id={`${id}-error`} role="alert" className="text-extra-small text-[var(--error)]">{message}</p>
      )}
    </div>
  );
}
