import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BedDouble, Check, Clock, MapPin, Plane, Bus, Sparkles, GitCompare } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { Button } from "@/components/ui/Button";
import { Val } from "@/components/ui/Val";
import { PriceTag } from "./PriceTag";
import type { TravelPackage } from "@/data/packages";
import { getDestination } from "@/data/destinations";
import { cn } from "@/utils/cn";

type CompareProps = { selected: boolean; disabled: boolean; onToggle: () => void };

/** Standard package card used across listings, related packages and destination pages. */
export function PackageCard({ pkg, compare, index = 0, bookingQuery = "" }: { pkg: TravelPackage; compare?: CompareProps; index?: number; bookingQuery?: string }) {
  const dest = getDestination(pkg.destinationSlug);
  const bookingUrl = `/book?package=${pkg.slug}${bookingQuery ? `&${bookingQuery}` : ""}`;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift",
        compare?.selected ? "border-gold ring-2 ring-gold/40" : "border-navy/5",
      )}
    >
      <Link to={`/packages/${pkg.slug}`} className="relative block" aria-label={`View ${pkg.title}`}>
        <SmartImage
          src={pkg.image}
          alt={`${pkg.title} — ${dest?.name ?? ""}`}
          wrapperClassName="aspect-[16/11]"
          zoom
          sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" aria-hidden />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy">
            {pkg.category}
          </span>
          {pkg.popular && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy">
              <Sparkles className="h-3 w-3" aria-hidden /> Popular
            </span>
          )}
        </div>
        <div className="absolute bottom-3 left-4 flex items-center gap-3 text-xs font-semibold text-white">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden /> {pkg.duration} days
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" aria-hidden /> {dest?.name}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-semibold leading-snug text-navy">
          <Link to={`/packages/${pkg.slug}`} className="transition-colors hover:text-royal">
            {pkg.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{pkg.summary}</p>

        <ul className="mt-4 space-y-2 text-sm text-ink-soft">
          <li className="flex gap-2.5">
            <BedDouble className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden />
            <span><Val>{pkg.hotel.name}</Val></span>
          </li>
          <li className="flex gap-2.5">
            <Plane className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden />
            <span><Val>{pkg.flight}</Val></span>
          </li>
          <li className="flex gap-2.5">
            <Bus className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden />
            <span className="line-clamp-1"><Val>{pkg.transport}</Val></span>
          </li>
        </ul>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {pkg.highlights.slice(0, 3).map((h) => (
            <li key={h} className="inline-flex items-center gap-1 rounded-full bg-ivory px-2.5 py-1 text-xs font-medium text-navy">
              <Check className="h-3 w-3 text-gold-dark" aria-hidden /> {h}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="flex items-end justify-between gap-3 border-t border-navy/10 pt-4">
            <PriceTag pkg={pkg} />
            {compare && (
              <button
                type="button"
                onClick={compare.onToggle}
                disabled={compare.disabled && !compare.selected}
                aria-pressed={compare.selected}
                className={cn(
                  "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 text-xs font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                  compare.selected
                    ? "border-gold bg-gold text-navy"
                    : "border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white",
                )}
              >
                {compare.selected ? <Check className="h-3.5 w-3.5" /> : <GitCompare className="h-3.5 w-3.5" />}
                {compare.selected ? "Added" : "Compare"}
              </button>
            )}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button to={`/packages/${pkg.slug}`} variant="outline" size="sm">
              View Details
            </Button>
            <Button to={bookingUrl} size="sm">
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
