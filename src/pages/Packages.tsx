import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { GitCompare, PackageSearch, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { PackageCard } from "@/components/cards/PackageCard";
import { CompareModal } from "@/components/cards/CompareModal";
import { Button } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";
import { usePageMeta } from "@/hooks/usePageMeta";
import { destinations } from "@/data/destinations";
import { packageCategories, packages } from "@/data/packages";
import { IMG } from "@/lib/images";
import { formatPrice } from "@/lib/format";
import { cn } from "@/utils/cn";

const durationOptions = [
  { value: "", label: "Any duration" },
  { value: "short", label: "Up to 6 days" },
  { value: "medium", label: "7 – 10 days" },
  { value: "long", label: "11+ days" },
];
const priceOptions = [
  { value: "", label: "Any price" },
  { value: "low", label: `Under ${formatPrice(1500)}` },
  { value: "mid", label: `${formatPrice(1500)} – ${formatPrice(2500)}` },
  { value: "high", label: `${formatPrice(2500)} and above` },
  { value: "request", label: "Price on request" },
];
const sortOptions = [
  { value: "", label: "Recommended" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "duration", label: "Duration: shortest first" },
];

const labelCls = "mb-1.5 block text-xs font-bold uppercase tracking-widest text-muted";

export default function Packages() {
  usePageMeta("Travel Packages", "Browse and compare Hajj, Umrah and international holiday packages. Filter by price, destination, duration and category.");
  const [params, setParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [compare, setCompare] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const q = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const destination = params.get("destination") ?? "";
  const duration = params.get("duration") ?? "";
  const price = params.get("price") ?? "";
  const sort = params.get("sort") ?? "";

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = packages.filter((p) => {
      if (category && p.category !== category) return false;
      if (destination && p.destinationSlug !== destination) return false;
      if (duration === "short" && p.duration > 6) return false;
      if (duration === "medium" && (p.duration < 7 || p.duration > 10)) return false;
      if (duration === "long" && p.duration < 11) return false;
      if (price === "request" && p.price != null) return false;
      if (price && price !== "request") {
        if (p.price == null) return false;
        if (price === "low" && p.price >= 1500) return false;
        if (price === "mid" && (p.price < 1500 || p.price > 2500)) return false;
        if (price === "high" && p.price <= 2500) return false;
      }
      if (term && !`${p.title} ${p.summary} ${p.category} ${p.highlights.join(" ")}`.toLowerCase().includes(term)) return false;
      return true;
    });
    const priceOf = (p: (typeof packages)[number], dir: 1 | -1) => (p.price ?? (dir === 1 ? Infinity : -Infinity));
    if (sort === "price-asc") list.sort((a, b) => priceOf(a, 1) - priceOf(b, 1));
    if (sort === "price-desc") list.sort((a, b) => priceOf(b, -1) - priceOf(a, -1));
    if (sort === "duration") list.sort((a, b) => a.duration - b.duration);
    return list;
  }, [q, category, destination, duration, price, sort]);

  const activeCount = [q, category, destination, duration, price].filter(Boolean).length;
  const comparing = packages.filter((p) => compare.includes(p.slug));

  const toggleCompare = (slug: string) =>
    setCompare((c) => (c.includes(slug) ? c.filter((s) => s !== slug) : c.length < 3 ? [...c, slug] : c));

  const destName = destinations.find((d) => d.slug === destination)?.name;
  const bookingParams = new URLSearchParams();
  const departureDate = params.get("date");
  const travelers = params.get("travelers");
  if (departureDate) bookingParams.set("date", departureDate);
  if (travelers) bookingParams.set("travelers", travelers);

  return (
    <>
      <PageHero
        eyebrow="Travel Packages"
        title="Find the Package That Fits Your Journey"
        subtitle="Filter by destination, price, duration and category — then compare up to three packages side by side."
        image={IMG.maldivesLagoon}
        crumbs={[{ label: "Home", to: "/" }, { label: "Packages" }]}
      />

      <section className="bg-ivory py-12 sm:py-16" aria-label="Packages">
        <div className="container-x">
          {/* Category chips */}
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2" role="group" aria-label="Filter by category">
            {(["", ...packageCategories] as const).map((c) => (
              <button
                key={c || "all"}
                onClick={() => setParam("category", c)}
                aria-pressed={category === c}
                className={cn(
                  "min-h-11 shrink-0 rounded-full border px-5 text-sm font-semibold transition-all duration-300",
                  category === c
                    ? "border-navy bg-navy text-white shadow-soft"
                    : "border-navy/15 bg-white text-navy hover:border-gold hover:shadow-soft",
                )}
              >
                {c === "" ? "All packages" : c === "Luxury" ? "Luxury Escape" : c}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-[18rem_1fr]">
            {/* Filters */}
            <aside aria-label="Filters" className="lg:sticky lg:top-24 lg:self-start">
              <button
                onClick={() => setShowFilters((s) => !s)}
                aria-expanded={showFilters}
                aria-controls="filter-panel"
                className="flex min-h-12 w-full items-center justify-between rounded-2xl border border-navy/10 bg-white px-5 font-semibold text-navy shadow-soft lg:hidden"
              >
                <span className="inline-flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4" aria-hidden /> Filters & sorting
                  {activeCount > 0 && (
                    <span className="grid h-6 min-w-6 place-items-center rounded-full bg-gold px-1.5 text-xs font-bold text-navy">
                      {activeCount}
                    </span>
                  )}
                </span>
                <span className="text-xs text-muted">{showFilters ? "Hide" : "Show"}</span>
              </button>

              <AnimatePresence initial={false}>
                <motion.div
                  id="filter-panel"
                  key="panel"
                  className={cn("overflow-hidden lg:!h-auto lg:!opacity-100", !showFilters && "hidden lg:block")}
                  initial={false}
                  animate={showFilters ? { height: "auto", opacity: 1 } : undefined}
                >
                  <form
                    onSubmit={(e) => e.preventDefault()}
                    role="search"
                    className="mt-3 space-y-5 rounded-2xl border border-navy/5 bg-white p-5 shadow-soft lg:mt-0"
                  >
                    <div>
                      <label htmlFor="f-q" className={labelCls}>
                        Search
                      </label>
                      <div className="relative">
                        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
                        <input
                          id="f-q"
                          type="search"
                          className="field pl-10"
                          placeholder="e.g. Maldives, Umrah…"
                          value={q}
                          onChange={(e) => setParam("q", e.target.value)}
                        />
                      </div>
                    </div>
                    {[
                      { id: "f-dest", label: "Destination", key: "destination", value: destination, options: [{ value: "", label: "All destinations" }, ...destinations.map((d) => ({ value: d.slug, label: `${d.name}` }))] },
                      { id: "f-dur", label: "Duration", key: "duration", value: duration, options: durationOptions },
                      { id: "f-price", label: "Price per person", key: "price", value: price, options: priceOptions },
                      { id: "f-sort", label: "Sort by", key: "sort", value: sort, options: sortOptions },
                    ].map((f) => (
                      <div key={f.id}>
                        <label htmlFor={f.id} className={labelCls}>
                          {f.label}
                        </label>
                        <select id={f.id} className="field" value={f.value} onChange={(e) => setParam(f.key, e.target.value)}>
                          {f.options.map((o) => (
                            <option key={o.value} value={o.value}>
                              {o.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      disabled={activeCount === 0 && !sort}
                      onClick={() => setParams({}, { replace: true })}
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden /> Reset all filters
                    </Button>
                    <p className="text-xs leading-relaxed text-muted">
                      Prices are sample values for demonstration. Hajj &amp; Umrah pricing is shown once confirmed by the agency.
                    </p>
                  </form>
                </motion.div>
              </AnimatePresence>
            </aside>

            {/* Results */}
            <div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-ink-soft" aria-live="polite">
                  {results.length} package{results.length === 1 ? "" : "s"} found
                  {destName && <> for <span className="text-navy">{destName}</span></>}
                </p>
                {activeCount > 0 && (
                  <ul className="flex flex-wrap gap-2" aria-label="Active filters">
                    {[
                      q && { k: "q", l: `“${q}”` },
                      category && { k: "category", l: category },
                      destination && { k: "destination", l: destName ?? destination },
                      duration && { k: "duration", l: durationOptions.find((o) => o.value === duration)?.label },
                      price && { k: "price", l: priceOptions.find((o) => o.value === price)?.label },
                    ]
                      .filter(Boolean)
                      .map((chip) => {
                        const c = chip as { k: string; l: string };
                        return (
                          <li key={c.k}>
                            <button
                              onClick={() => setParam(c.k, "")}
                              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-gold/20 px-3 text-xs font-bold text-navy transition-colors hover:bg-gold/40"
                              aria-label={`Remove filter ${c.l}`}
                            >
                              {c.l} <X className="h-3 w-3" aria-hidden />
                            </button>
                          </li>
                        );
                      })}
                  </ul>
                )}
              </div>

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence>
                  {results.map((p, i) => (
                    <PackageCard
                      key={p.slug}
                      pkg={p}
                      index={i}
                      bookingQuery={bookingParams.toString()}
                      compare={{
                        selected: compare.includes(p.slug),
                        disabled: compare.length >= 3,
                        onToggle: () => toggleCompare(p.slug),
                      }}
                    />
                  ))}
                </AnimatePresence>
              </div>

              {results.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-3xl border border-dashed border-gold/60 bg-white p-10 text-center"
                >
                  <PackageSearch className="mx-auto h-10 w-10 text-gold-dark" aria-hidden />
                  <h3 className="mt-4 text-xl font-semibold text-navy">No packages match your filters</h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-ink-soft">
                    Try widening your search — or let a consultant build a package around your needs.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <Button variant="outline" size="sm" onClick={() => setParams({}, { replace: true })}>
                      <RotateCcw className="h-4 w-4" /> Reset filters
                    </Button>
                    <Button to="/contact?topic=Customized%20travel%20planning" size="sm">
                      Request custom package
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Custom trip banner */}
              <div className="relative isolate mt-10 overflow-hidden rounded-3xl bg-navy p-7 text-white sm:p-9">
                <SmartImage src={IMG.swissSail} alt="" wrapperClassName="absolute inset-0 -z-20" sizes="80vw" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900/95 to-navy/70" aria-hidden />
                <h3 className="text-2xl font-semibold">Need something different?</h3>
                <p className="mt-2 max-w-lg text-sm text-white/80">
                  Every package can be customised — dates, hotels, cities and add-ons. Tell us what you need.
                </p>
                <Button to="/contact?topic=Customized%20travel%20planning" className="mt-5" arrow>
                  Customise a Package
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compare bar */}
      <AnimatePresence>
        {compare.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="fixed bottom-4 left-4 right-24 z-[55] mx-auto max-w-2xl rounded-2xl border border-gold/40 bg-navy p-3 text-white shadow-lift sm:right-28"
            role="region"
            aria-label="Package comparison"
          >
            <div className="flex items-center gap-3">
              <ul className="flex flex-1 gap-2 overflow-hidden">
                {comparing.map((p) => (
                  <li key={p.slug} className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg sm:h-12 sm:w-16">
                    <SmartImage src={p.image} alt={p.title} wrapperClassName="h-full w-full" sizes="64px" />
                    <button
                      onClick={() => toggleCompare(p.slug)}
                      aria-label={`Remove ${p.title} from comparison`}
                      className="absolute right-0.5 top-0.5 grid h-5 w-5 place-items-center rounded-full bg-navy/80 text-white hover:bg-[#b3392b]"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </li>
                ))}
                <li className="hidden self-center pl-1 text-xs text-white/70 sm:block">{compare.length}/3 selected</li>
              </ul>
              <Button size="sm" onClick={() => setCompareOpen(true)} disabled={compare.length < 2}>
                <GitCompare className="h-4 w-4" aria-hidden /> Compare{compare.length < 2 ? " (pick 2+)" : ""}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <CompareModal
        open={compareOpen && comparing.length >= 2}
        items={comparing}
        onClose={() => setCompareOpen(false)}
        onRemove={(slug) => {
          toggleCompare(slug);
          if (comparing.length <= 2) setCompareOpen(false);
        }}
      />
    </>
  );
}
