import { Link } from "react-router-dom";
import { company } from "@/data/site";
import { cn } from "@/utils/cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("h-10 w-10", className)} aria-hidden>
      <rect width="48" height="48" rx="13" fill="#10243A" />
      <g fill="none" stroke="#C6A15B" strokeWidth="2">
        <rect x="14" y="14" width="20" height="20" />
        <rect x="14" y="14" width="20" height="20" transform="rotate(45 24 24)" />
      </g>
      <circle cx="24" cy="24" r="3.2" fill="#C6A15B" />
    </svg>
  );
}

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link to="/" className={cn("group inline-flex items-center gap-3", className)} aria-label={`${company.name} — home`}>
      <LogoMark className="transition-transform duration-500 group-hover:rotate-[45deg] ring-1 ring-gold/40 rounded-xl" />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-xl font-semibold tracking-tight", light ? "text-white" : "text-navy")}>
          {company.name}
        </span>
        <span
          className={cn(
            "mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.22em]",
            light ? "text-gold" : "text-gold-dark",
          )}
        >
          {company.suffix}
        </span>
      </span>
    </Link>
  );
}
