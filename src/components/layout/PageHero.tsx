import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn } from "@/utils/cn";

type Crumb = { label: string; to?: string };

type Props = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  image: string;
  imageAlt?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
  compact?: boolean;
};

export function PageHero({ eyebrow, title, subtitle, image, imageAlt = "", crumbs, children, compact }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <SmartImage
        src={image}
        alt={imageAlt}
        priority
        sizes="100vw"
        wrapperClassName="absolute inset-0 -z-20"
        className="scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-900/85 via-navy/70 to-navy-900/90" aria-hidden />
      <div className="bg-islamic-gold absolute inset-0 -z-10 opacity-[0.06]" aria-hidden />
      <div
        className={cn(
          "container-x flex flex-col justify-end",
          compact ? "min-h-[18rem] pb-10 pt-32" : "min-h-[22rem] pb-14 pt-36 sm:min-h-[26rem] lg:min-h-[30rem]",
        )}
      >
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-white/70">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {c.to ? (
                    <Link to={c.to} className="transition-colors hover:text-gold">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-gold" aria-current="page">
                      {c.label}
                    </span>
                  )}
                  {i < crumbs.length - 1 && <ChevronRight className="h-3 w-3" aria-hidden />}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-gold">
              <span className="h-px w-8 bg-gold" aria-hidden />
              {eyebrow}
            </p>
          )}
          <h1 className="text-[clamp(2.25rem,9vw,3rem)] font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">{title}</h1>
          {subtitle && <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{subtitle}</p>}
          {children && <div className="mt-7">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
