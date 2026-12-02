import { useEffect, useState } from "react";
import { cn } from "../lib/utils";

type SmartImageProps = {
  src: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
  fallbackLabel?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
};

export function SmartImage({
  src,
  alt,
  className,
  fallbackSrc,
  fallbackLabel,
  loading = "lazy",
  fetchPriority = "auto",
}: SmartImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-ink-soft via-ink to-brand/30",
          className,
        )}
      >
        <span className="px-6 text-center font-display text-lg font-semibold text-white/70">
          {fallbackLabel ?? "BY INOVATION"}
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => {
        if (fallbackSrc && currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}
