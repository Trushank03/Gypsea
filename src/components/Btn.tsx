import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../utils/cn";

type Props = {
  children: ReactNode;
  variant?: "solid" | "ghost" | "light" | "marigold";
  className?: string;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  arrow?: boolean;
};

const styles = {
  solid: { base: "border-ink bg-ink text-ivory", fill: "bg-marigold", hover: "group-hover:text-ink" },
  marigold: { base: "border-marigold bg-marigold text-ink", fill: "bg-ink", hover: "group-hover:text-ivory" },
  ghost: { base: "border-ink/30 text-ink", fill: "bg-ink", hover: "group-hover:text-ivory" },
  light: { base: "border-white/60 text-white", fill: "bg-white", hover: "group-hover:text-ink" },
};

export function Btn({
  children,
  variant = "solid",
  className,
  to,
  href,
  onClick,
  type = "button",
  disabled,
  arrow = true,
}: Props) {
  const s = styles[variant];
  const cls = cn(
    "group relative inline-flex items-center justify-center gap-4 overflow-hidden border px-8 py-4 text-[11px] font-normal uppercase tracking-[0.28em] transition-colors duration-500 disabled:cursor-not-allowed disabled:opacity-40",
    s.base,
    className
  );
  const inner = (
    <>
      <span
        className={cn(
          "absolute inset-0 translate-y-full transition-transform duration-[600ms] ease-silk group-hover:translate-y-0",
          s.fill
        )}
      />
      <span className={cn("relative z-10 flex items-center gap-4 transition-colors duration-500", s.hover)}>
        {children}
        {arrow && (
          <svg
            width="22"
            height="8"
            viewBox="0 0 22 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="transition-transform duration-500 ease-silk group-hover:translate-x-1.5"
          >
            <path d="M0 4h20M17 1l3 3-3 3" />
          </svg>
        )}
      </span>
    </>
  );
  if (to)
    return (
      <Link to={to} className={cls}>
        {inner}
      </Link>
    );
  if (href)
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {inner}
      </a>
    );
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {inner}
    </button>
  );
}
