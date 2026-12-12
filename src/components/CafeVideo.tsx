import { useEffect, useRef } from "react";
import { cn } from "../utils/cn";

/**
 * Muted, looping café footage.
 * Plays only while visible so several clips can share the page without
 * burning CPU/network, and stays paused for reduced-motion visitors.
 */
export function CafeVideo({
  src,
  poster,
  label,
  className,
  loop = true,
  controls = false,
  autoPlay = true,
}: {
  src: string;
  poster?: string;
  label: string;
  className?: string;
  loop?: boolean;
  controls?: boolean;
  autoPlay?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || !autoPlay || controls) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.2 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [autoPlay, controls]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop={loop}
      controls={controls}
      playsInline
      preload="metadata"
      autoPlay={autoPlay && !controls}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

/** Small play badge used on video tiles. */
export function PlayBadge({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid h-12 w-12 place-items-center rounded-full border border-white/60 bg-ink/25 text-white backdrop-blur-sm",
        className
      )}
    >
      <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-current" aria-hidden>
        <path d="M8 5.5v13l11-6.5-11-6.5Z" />
      </svg>
    </span>
  );
}
