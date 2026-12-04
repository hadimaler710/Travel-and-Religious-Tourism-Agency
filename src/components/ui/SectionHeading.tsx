import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  as: Tag = "h2",
  id,
  className,
}: Props) {
  const dark = tone === "dark";
  return (
    <Reveal className={cn(align === "center" ? "mx-auto text-center" : "text-left", "max-w-3xl", className)}>
      <p
        className={cn(
          "inline-flex items-center gap-2.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] sm:gap-3 sm:text-xs sm:tracking-[0.24em]",
          dark ? "text-gold" : "text-gold-dark",
        )}
      >
        <span className={cn("h-px w-8", dark ? "bg-gold" : "bg-gold-dark")} aria-hidden />
        {eyebrow}
        {align === "center" && <span className={cn("h-px w-8", dark ? "bg-gold" : "bg-gold-dark")} aria-hidden />}
      </p>
      <Tag
        id={id}
        className={cn(
          "mt-4 text-[clamp(1.85rem,6vw,2.25rem)] font-semibold leading-[1.15] sm:text-4xl lg:text-[2.75rem]",
          dark ? "text-white" : "text-navy",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", dark ? "text-white/75" : "text-ink-soft")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
