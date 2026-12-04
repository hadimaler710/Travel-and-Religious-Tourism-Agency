import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BedDouble, Bus, Check, Clock, Plane } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { Button } from "@/components/ui/Button";
import { Val } from "@/components/ui/Val";
import { PriceTag } from "./PriceTag";
import type { TravelPackage } from "@/data/packages";
import { cn } from "@/utils/cn";

type Props = { pkg: TravelPackage; tone?: "dark" | "light"; index?: number };

/** Detailed card for Hajj & Umrah packages. All fields support editable placeholders. */
export function ReligiousPackageCard({ pkg, tone = "dark", index = 0 }: Props) {
  const dark = tone === "dark";
  const rows = [
    { icon: Clock, label: "Duration", node: <>{pkg.duration} days (indicative)</> },
    {
      icon: BedDouble,
      label: "Hotel accommodation",
      node: (
        <>
          {pkg.hotel.category} · <Val>{pkg.hotel.name}</Val>
        </>
      ),
    },
    { icon: Plane, label: "Flight information", node: <Val>{pkg.flight}</Val> },
    { icon: Bus, label: "Transportation", node: <Val>{pkg.transport}</Val> },
  ];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-500 hover:-translate-y-1.5",
        dark
          ? "on-dark border-white/10 bg-white/[0.06] backdrop-blur-sm hover:border-gold/60 hover:bg-white/[0.09]"
          : "border-navy/5 bg-white shadow-soft hover:shadow-lift",
      )}
    >
      <Link to={`/packages/${pkg.slug}`} className="relative block" aria-label={`View ${pkg.title}`}>
        <SmartImage
          src={pkg.image}
          alt={`${pkg.title} — pilgrims in Makkah and Madinah`}
          wrapperClassName="aspect-[16/8]"
          zoom
          sizes="(min-width: 1024px) 40vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent" aria-hidden />
        <span className="absolute left-4 top-4 rounded-full bg-gold px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
          {pkg.tier}
        </span>
        {pkg.popular && (
          <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy">
            Most chosen
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className={cn("text-2xl font-semibold", dark ? "text-white" : "text-navy")}>
          <Link to={`/packages/${pkg.slug}`}>{pkg.title}</Link>
        </h3>
        <p className={cn("mt-2 text-sm leading-relaxed", dark ? "text-white/70" : "text-ink-soft")}>{pkg.summary}</p>

        <dl className={cn("mt-5 space-y-3.5 text-sm", dark ? "text-white/80" : "text-ink-soft")}>
          {rows.map(({ icon: Icon, label, node }) => (
            <div key={label} className="flex gap-3">
              <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", dark ? "text-gold" : "text-gold-dark")} aria-hidden />
              <div className="min-w-0">
                <dt className={cn("text-[0.68rem] font-bold uppercase tracking-widest", dark ? "text-white/50" : "text-muted")}>
                  {label}
                </dt>
                <dd className="mt-0.5 leading-snug">{node}</dd>
              </div>
            </div>
          ))}
        </dl>

        <div className="mt-5">
          <p className={cn("text-[0.68rem] font-bold uppercase tracking-widest", dark ? "text-white/50" : "text-muted")}>
            Included services
          </p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {pkg.included.slice(0, 5).map((s) => (
              <li
                key={s}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium",
                  dark ? "bg-white/10 text-white/85" : "bg-ivory text-navy",
                )}
              >
                <Check className="h-3 w-3 text-gold" aria-hidden /> {s}
              </li>
            ))}
            {pkg.included.length > 5 && (
              <li className={cn("px-1.5 py-1 text-xs font-semibold", dark ? "text-gold" : "text-gold-dark")}>
                +{pkg.included.length - 5} more
              </li>
            )}
          </ul>
        </div>

        <div className="mt-auto pt-6">
          <div className={cn("border-t pt-4", dark ? "border-white/10" : "border-navy/10")}>
            <PriceTag pkg={pkg} tone={dark ? "dark" : "light"} />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button to={`/packages/${pkg.slug}`} variant={dark ? "glass" : "outline"} size="sm">
              View Details
            </Button>
            <Button to={`/book?package=${pkg.slug}`} size="sm">
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
