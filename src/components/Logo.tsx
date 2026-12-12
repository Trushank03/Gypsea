import { cn } from "../utils/cn";

export function Logo({ className, size = "md" }: { className?: string; size?: "md" | "xl" }) {
  return (
    <span className={cn("inline-flex flex-col items-center leading-none", className)}>
      <span
        className={cn(
          "font-script",
          size === "md" ? "text-[2.6rem] md:text-[3rem]" : "text-[clamp(6rem,22vw,16rem)]"
        )}
      >
        gypsea
      </span>
      <span
        className={cn(
          "uppercase font-normal",
          size === "md"
            ? "-mt-1.5 text-[8px] tracking-[0.6em] pl-[0.6em]"
            : "-mt-3 text-[clamp(0.6rem,1.6vw,1.1rem)] tracking-[0.9em] pl-[0.9em]"
        )}
      >
        Cafe
      </span>
    </span>
  );
}
