import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, Search, X } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { Button } from "@/components/ui/Button";
import { usePageMeta } from "@/hooks/usePageMeta";
import { categoryBlurb, destinationCategories, destinations, type DestinationCategory } from "@/data/destinations";
import { cn } from "@/utils/cn";
import { IMG } from "@/lib/images";

export default function Destinations() {
  usePageMeta("Travel Destinations", "Explore Istanbul, Dubai, Paris, Maldives, Kuala Lumpur, Switzerland and the holy cities of Makkah & Madinah.");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<DestinationCategory | "All">("All");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return destinations.filter(
      (d) =>
        (category === "All" || d.category === category) &&
        (!q || `${d.name} ${d.country} ${d.tagline} ${d.highlights.join(" ")}`.toLowerCase().includes(q)),
    );
  }, [query, category]);

  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="Where Will Your Journey Take You?"
        subtitle="From the holy cities to island lagoons and alpine peaks — explore destinations curated for comfort and meaning."
        image={IMG.dubaiWide}
        crumbs={[{ label: "Home", to: "/" }, { label: "Destinations" }]}
      />

      {/* Categories */}
      <section className="bg-ivory pb-6 pt-16 sm:pt-20" aria-labelledby="cat-title">
        <div className="container-x">
          <SectionHeading id="cat-title" eyebrow="Destination Categories" title="Choose Your Kind of Journey" />
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {destinationCategories.map((c, i) => {
              const items = destinations.filter((d) => d.category === c);
              const active = category === c;
              return (
                <li key={c}>
                  <Reveal delay={i * 0.07} className="h-full">
                    <button
                      onClick={() => {
                        setCategory(active ? "All" : c);
                        document.getElementById("destination-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      aria-pressed={active}
                      className={cn(
                        "group relative h-44 w-full overflow-hidden rounded-2xl text-left shadow-soft transition-all duration-500 hover:-translate-y-1 sm:h-52",
                        active && "ring-4 ring-gold",
                      )}
                    >
                      <SmartImage src={items[0].image} alt="" wrapperClassName="absolute inset-0" zoom sizes="25vw" />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/40 to-navy-900/10" aria-hidden />
                      <div className="absolute inset-x-0 bottom-0 p-4">
                        <p className="font-display text-lg font-semibold leading-tight text-white sm:text-xl">{c}</p>
                        <p className="mt-1 hidden text-xs text-white/75 sm:block">{categoryBlurb[c]}</p>
                        <p className="mt-1.5 text-xs font-bold text-gold">
                          {items.length} destination{items.length > 1 ? "s" : ""}
                        </p>
                      </div>
                    </button>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Search & results */}
      <section id="destination-results" className="scroll-mt-24 bg-ivory py-14 sm:py-16" aria-label="Destination results">
        <div className="container-x">
          <div className="flex flex-col gap-4 rounded-2xl border border-navy/5 bg-white p-4 shadow-soft sm:p-5 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <label htmlFor="dest-search" className="sr-only">
                Search destinations
              </label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden />
              <input
                id="dest-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by city, country or attraction…"
                className="field pl-12"
              />
            </div>
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:pb-0" role="group" aria-label="Filter by category">
              {(["All", ...destinationCategories] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                  className={cn(
                    "min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition-all",
                    category === c
                      ? "border-navy bg-navy text-white"
                      : "border-navy/15 text-navy hover:border-gold hover:bg-ivory",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-sm font-semibold text-ink-soft" aria-live="polite">
            Showing {results.length} destination{results.length === 1 ? "" : "s"}
            {category !== "All" && ` in ${category}`}
            {query && ` matching “${query}”`}
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {results.map((d, i) => (
                <DestinationCard key={d.slug} destination={d} index={i} animateLayout className="h-[26rem] sm:h-[28rem]" />
              ))}
            </AnimatePresence>
          </div>

          {results.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mx-auto mt-6 max-w-md rounded-3xl border border-dashed border-gold/60 bg-white p-10 text-center"
            >
              <Compass className="mx-auto h-10 w-10 text-gold-dark" aria-hidden />
              <h3 className="mt-4 text-xl font-semibold text-navy">No destinations found</h3>
              <p className="mt-2 text-sm text-ink-soft">Try a different keyword or clear the filters. Or tell us where you dream of going.</p>
              <div className="mt-5 flex justify-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                  }}
                >
                  <X className="h-4 w-4" /> Clear filters
                </Button>
                <Button to="/contact?topic=Customized%20travel%20planning" size="sm">
                  Request custom trip
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <section className="bg-ivory px-4 pb-20 sm:px-6">
        <Reveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[2rem] bg-navy p-8 text-white sm:p-12 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-semibold">Can’t see your dream destination?</h2>
            <p className="mt-2 max-w-xl text-white/75">
              We design private itineraries to almost anywhere. Share your wishes and we will build a plan around them.
            </p>
          </div>
          <Button to="/contact?topic=Customized%20travel%20planning" arrow size="lg">
            Plan a Custom Trip
          </Button>
        </Reveal>
      </section>
    </>
  );
}
