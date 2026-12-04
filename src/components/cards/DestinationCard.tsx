import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { formatPrice } from "@/lib/format";
import { packagesByDestination } from "@/data/packages";
import type { Destination } from "@/data/destinations";
import { cn } from "@/utils/cn";

type Props = {
  destination: Destination;
  className?: string;
  imageClassName?: string;
  index?: number;
  /** Used with `layout` animations inside filterable grids. */
  animateLayout?: boolean;
};

/** Large photographic destination card with hover reveal. */
export function DestinationCard({ destination: d, className, index = 0, animateLayout }: Props) {
  const count = packagesByDestination(d.slug).length;
  return (
    <motion.article
      layout={animateLayout}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={animateLayout ? { opacity: 0, scale: 0.96 } : undefined}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={cn("group relative isolate overflow-hidden rounded-3xl bg-navy shadow-soft", className)}
    >
      <SmartImage
        src={d.image}
        alt={`${d.name}, ${d.country}`}
        wrapperClassName="absolute inset-0"
        zoom
        sizes="(min-width: 1024px) 50vw, 100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-900/95 via-navy-900/35 to-navy-900/5 transition-opacity duration-500 group-hover:from-navy-900"
        aria-hidden
      />

      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
          <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden /> {d.country}
        </span>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:bg-gold group-hover:text-navy group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" aria-hidden />
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{d.tagline}</p>
        <h3 className="mt-1.5 text-3xl font-semibold text-white sm:text-[2rem]">
          <Link
            to={`/destinations/${d.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
            aria-label={`Explore ${d.name}, ${d.country}`}
          >
            {d.name}
          </Link>
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80 sm:text-[0.95rem]">{d.description}</p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-white/80">
            {d.startingPrice ? (
              <>
                <span className="text-xs uppercase tracking-widest text-white/60">From </span>
                <span className="font-display text-xl font-semibold text-gold">{formatPrice(d.startingPrice)}</span>
              </>
            ) : (
              <span className="text-xs font-semibold uppercase tracking-widest text-white/70">Price on request</span>
            )}
            <span className="ml-3 text-xs text-white/60">
              {count} package{count === 1 ? "" : "s"}
            </span>
          </div>
          <span className="inline-flex min-h-10 items-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-navy transition-all duration-300 group-hover:gap-3 group-hover:shadow-gold">
            Explore Destination
          </span>
        </div>
      </div>
    </motion.article>
  );
}
