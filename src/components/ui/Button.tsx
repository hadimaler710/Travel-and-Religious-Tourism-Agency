import { Link } from "react-router-dom";
import { ArrowRight, LoaderCircle } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type Variant = "gold" | "navy" | "outline" | "glass" | "white" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-navy hover:bg-[#d4b172] shadow-gold hover:shadow-[0_18px_34px_-12px_rgba(198,161,91,0.75)]",
  navy: "bg-navy text-white hover:bg-royal shadow-soft",
  outline: "border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-white",
  glass: "border border-white/40 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-navy",
  white: "bg-white text-navy hover:bg-gold-light shadow-soft",
  ghost: "text-navy hover:bg-navy/5",
};

const sizes: Record<Size, string> = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-12 px-6 text-[0.95rem]",
  lg: "min-h-14 px-8 text-base",
};

type Props = {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  loading?: boolean;
  className?: string;
  children: ReactNode;
  /** Internal route (react-router) */
  to?: string;
  /** External link */
  href?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "aria-label"?: string;
  "aria-expanded"?: boolean;
};

export function Button({
  variant = "gold",
  size = "md",
  arrow,
  loading,
  className,
  children,
  to,
  href,
  onClick,
  type = "button",
  disabled,
  ...aria
}: Props) {
  const classes = cn(
    "group/btn inline-flex min-w-0 max-w-full items-center justify-center gap-2 rounded-full text-center font-semibold leading-snug tracking-[0.01em] transition-all duration-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
  const content = (
    <>
      {loading && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />}
      <span className="inline-flex min-w-0 flex-wrap items-center justify-center gap-2">{children}</span>
      {arrow && !loading && (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...aria}>
        {content}
      </Link>
    );
  }
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...aria}
      >
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={classes} disabled={loading || disabled} onClick={onClick} {...aria}>
      {content}
    </button>
  );
}
