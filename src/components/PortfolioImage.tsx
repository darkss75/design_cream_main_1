import { useState } from "react";
import { cn } from "@/lib/utils";

interface PortfolioImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  /** Text shown when the photo cannot be loaded. */
  label?: string;
  loading?: "lazy" | "eager";
}

/**
 * Portfolio photo with a graceful fallback.
 * Blog galleries are served from Naver, which rejects requests that carry a
 * third-party Referer — hence referrerPolicy="no-referrer".
 */
const PortfolioImage = ({
  src,
  alt,
  className,
  label = "사진 준비 중",
  loading = "lazy",
}: PortfolioImageProps) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={cn(
          "flex h-full w-full items-center justify-center bg-ivory-deep text-center",
          className,
        )}
      >
        <span className="whitespace-pre-line px-3 text-[11px] leading-relaxed tracking-[0.06em] text-stone">
          {label}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export default PortfolioImage;
