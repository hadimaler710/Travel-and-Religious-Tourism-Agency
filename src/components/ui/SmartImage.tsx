import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/utils/cn";

type Props = {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Adds a slow zoom when a parent with the `group` class is hovered. */
  zoom?: boolean;
};

const WIDTHS = [480, 800, 1200, 1800];

/**
 * Lazy-loaded responsive image with a shimmer skeleton and graceful error fallback.
 */
export function SmartImage({
  src,
  alt,
  className,
  wrapperClassName,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  zoom,
}: Props) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const responsive = src.includes("images.pexels.com") && /[?&]w=\d+/.test(src);
  const srcSet = responsive
    ? WIDTHS.map((w) => `${src.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`).join(", ")
    : undefined;

  return (
    <div className={cn("relative overflow-hidden bg-sand", wrapperClassName)}>
      {!loaded && !failed && <div className="shimmer absolute inset-0" aria-hidden />}
      {failed ? (
        <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-navy to-royal text-white/60">
          <ImageOff className="h-8 w-8" aria-hidden />
        </div>
      ) : (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "h-full w-full object-cover transition-all duration-700",
            loaded ? "opacity-100" : "opacity-0",
            zoom && "duration-[900ms] ease-out group-hover:scale-[1.06]",
            className,
          )}
        />
      )}
    </div>
  );
}
