import { useState } from "react";
import { useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { BedDouble, Bus, Check, ChevronDown, Clock, Info, MapPin, Plane, Sun, X } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { PackageCard } from "@/components/cards/PackageCard";
import { PriceTag } from "@/components/cards/PriceTag";
import { BookingForm } from "@/components/forms/BookingForm";
import { Button } from "@/components/ui/Button";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { Val } from "@/components/ui/Val";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { usePageMeta } from "@/hooks/usePageMeta";
import { getDestination } from "@/data/destinations";
import { getPackage, packages } from "@/data/packages";
import { whatsappLink } from "@/lib/format";
import { cn } from "@/utils/cn";
import NotFound from "./NotFound";

export default function PackageDetail() {
  const { slug } = useParams();
  const pkg = getPackage(slug);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [openDay, setOpenDay] = useState(0);
  usePageMeta(pkg ? pkg.title : "Package not found", pkg?.summary);

  if (!pkg) return <NotFound />;
  const dest = getDestination(pkg.destinationSlug);
  const gallery = pkg.gallery;
  const related = [
    ...packages.filter((p) => p.slug !== pkg.slug && (p.destinationSlug === pkg.destinationSlug || p.category === pkg.category)),
    ...packages.filter((p) => p.slug !== pkg.slug),
  ]
    .filter((p, i, arr) => arr.findIndex((x) => x.slug === p.slug) === i)
    .slice(0, 3);

  const goBooking = () => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <>
      <PageHero
        eyebrow={pkg.tier ? `${pkg.category} · ${pkg.tier}` : pkg.category}
        title={pkg.title}
        subtitle={pkg.summary}
        image={pkg.image}
        imageAlt={pkg.title}
        crumbs={[{ label: "Home", to: "/" }, { label: "Packages", to: "/packages" }, { label: pkg.title }]}
      >
        <ul className="flex flex-wrap gap-2.5 text-sm font-semibold">
          {[
            { icon: Clock, t: `${pkg.duration} days` },
            { icon: MapPin, t: dest ? `${dest.name}, ${dest.country}` : "" },
            ...(pkg.season ? [{ icon: Sun, t: `Best: ${pkg.season}` }] : []),
          ].map((c) => (
            <li key={c.t} className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur-md">
              <c.icon className="h-4 w-4 text-gold" aria-hidden /> {c.t}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Gallery */}
      <section className="bg-ivory pt-10 sm:pt-14" aria-label="Photo gallery">
        <div className="container-x">
          <div className="grid h-[22rem] grid-cols-2 grid-rows-2 gap-3 sm:h-[28rem] sm:grid-cols-4 sm:gap-4 lg:h-[32rem]">
            {gallery.slice(0, 4).map((src, i) => (
              <button
                key={src}
                onClick={() => setLightbox(i)}
                aria-label={`Open gallery image ${i + 1}`}
                className={cn(
                  "group relative overflow-hidden rounded-2xl shadow-soft",
                  i === 0 && "col-span-2 sm:row-span-2",
                  i === 1 && "sm:col-span-2",
                  i === 3 && "hidden sm:block",
                )}
              >
                <SmartImage src={src} alt={`${pkg.title} photo ${i + 1}`} wrapperClassName="h-full w-full" zoom priority={i === 0} sizes="(min-width:1024px) 50vw, 100vw" />
                {i === 3 && (
                  <span className="absolute bottom-3 right-3 rounded-full bg-navy/85 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
                    View gallery
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>
      <Lightbox
        images={gallery.map((src, i) => ({ src, alt: `${pkg.title} photo ${i + 1}` }))}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onChange={setLightbox}
      />

      {/* Body */}
      <section className="bg-ivory py-12 sm:py-16" aria-label="Package details">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_22rem] xl:grid-cols-[1fr_24rem]">
          <div className="min-w-0 space-y-14">
            {pkg.placeholder && (
              <div className="flex items-start gap-3 rounded-2xl border border-gold/40 bg-gold/10 p-4 text-sm text-ink">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden />
                <p>
                  Items shown as <span className="placeholder-chip">[bracketed text]</span> are editable placeholders. Hotel names,
                  flights, availability and pricing will be confirmed by our consultants before booking.
                </p>
              </div>
            )}

            <Reveal>
              <h2 className="text-3xl font-semibold text-navy">Package overview</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">{pkg.overview}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {pkg.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-soft">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold/20 text-gold-dark">
                      <Check className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="font-semibold text-navy">{h}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Itinerary */}
            <Reveal>
              <h2 className="text-3xl font-semibold text-navy">Travel itinerary</h2>
              <ol className="relative mt-6 space-y-3 before:absolute before:bottom-4 before:left-[1.35rem] before:top-4 before:w-px before:bg-gold/40">
                {pkg.itinerary.map((it, i) => {
                  const open = openDay === i;
                  return (
                    <li key={it.day + i} className="relative pl-14">
                      <span
                        className={cn(
                          "absolute left-0 top-3 grid h-11 w-11 place-items-center rounded-full border-4 border-ivory text-xs font-extrabold transition-colors",
                          open ? "bg-gold text-navy" : "bg-navy text-white",
                        )}
                        aria-hidden
                      >
                        {i + 1}
                      </span>
                      <div className="overflow-hidden rounded-2xl border border-navy/5 bg-white shadow-soft">
                        <h3>
                          <button
                            onClick={() => setOpenDay(open ? -1 : i)}
                            aria-expanded={open}
                            className="flex min-h-16 w-full items-center justify-between gap-3 px-5 py-3 text-left"
                          >
                            <span>
                              <span className="block text-xs font-bold uppercase tracking-widest text-gold-dark">{it.day}</span>
                              <span className="font-display text-lg font-semibold text-navy">{it.title}</span>
                            </span>
                            <ChevronDown className={cn("h-5 w-5 shrink-0 text-navy transition-transform duration-300", open && "rotate-180")} aria-hidden />
                          </button>
                        </h3>
                        <AnimatePresence initial={false}>
                          {open && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <p className="px-5 pb-5 leading-relaxed text-ink-soft">{it.text}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </Reveal>

            {/* Accommodation & travel */}
            <Reveal>
              <h2 className="text-3xl font-semibold text-navy">Accommodation &amp; travel</h2>
              <dl className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: BedDouble, label: "Accommodation", value: pkg.hotel.name, sub: pkg.hotel.category },
                  { icon: Plane, label: "Flights", value: pkg.flight },
                  { icon: Bus, label: "Transport", value: pkg.transport },
                ].map((r) => (
                  <div key={r.label} className="rounded-2xl border border-navy/5 bg-white p-5 shadow-soft">
                    <r.icon className="h-6 w-6 text-gold-dark" aria-hidden />
                    <dt className="mt-3 text-xs font-bold uppercase tracking-widest text-muted">{r.label}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-navy">
                      <Val>{r.value}</Val>
                      {r.sub && <span className="mt-1 block text-xs font-semibold text-ink-soft">{r.sub}</span>}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* Included / excluded */}
            <Reveal>
              <h2 className="text-3xl font-semibold text-navy">What’s included</h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-navy/5 bg-white p-6 shadow-soft">
                  <h3 className="font-display text-xl font-semibold text-navy">Included</h3>
                  <ul className="mt-4 space-y-3">
                    {pkg.included.map((i) => (
                      <li key={i} className="flex gap-3 text-sm text-ink">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#e3f1e6] text-[#1f7a3d]">
                          <Check className="h-3 w-3" aria-hidden />
                        </span>
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-navy/5 bg-white p-6 shadow-soft">
                  <h3 className="font-display text-xl font-semibold text-navy">Not included</h3>
                  <ul className="mt-4 space-y-3">
                    {pkg.excluded.map((i) => (
                      <li key={i} className="flex gap-3 text-sm text-ink">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#fbe7e4] text-[#b3392b]">
                          <X className="h-3 w-3" aria-hidden />
                        </span>
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Sticky price card */}
          <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Price information">
            <Reveal>
              <div className="overflow-hidden rounded-3xl bg-navy text-white shadow-lift">
                <div className="bg-islamic-gold relative p-6 sm:p-7">
                  <div className="absolute inset-0 bg-navy/90" aria-hidden />
                  <div className="relative">
                    <p className="text-xs font-bold uppercase tracking-widest text-gold">Price information</p>
                    <div className="mt-3 on-dark">
                      <PriceTag pkg={pkg} tone="dark" size="lg" />
                    </div>
                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-white/85">
                      <li className="flex justify-between gap-3">
                        <span className="text-white/60">Duration</span> <span className="font-semibold">{pkg.duration} days</span>
                      </li>
                      <li className="flex justify-between gap-3">
                        <span className="text-white/60">Category</span> <span className="font-semibold">{pkg.category}</span>
                      </li>
                      <li className="flex justify-between gap-3">
                        <span className="text-white/60">Destination</span> <span className="font-semibold">{dest?.name}</span>
                      </li>
                      <li className="flex justify-between gap-3">
                        <span className="text-white/60">Payment</span> <span className="font-semibold">Confirmed in writing</span>
                      </li>
                    </ul>
                    <div className="mt-6 grid gap-3">
                      <Button onClick={goBooking} size="lg" arrow>
                        Book This Package
                      </Button>
                      <Button
                        href={whatsappLink(`Assalamu alaikum, I'd like to know more about "${pkg.title}".`)}
                        variant="glass"
                      >
                        <WhatsAppIcon className="h-5 w-5" /> Ask on WhatsApp
                      </Button>
                    </div>
                    <p className="mt-4 text-xs leading-relaxed text-white/60">
                      Final price depends on travel dates, room type and group size. No payment is required to send an inquiry.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Booking */}
      <section id="booking" className="scroll-mt-20 bg-white py-16 sm:py-20" aria-labelledby="book-title">
        <div className="container-x max-w-4xl">
          <SectionHeading
            id="book-title"
            eyebrow="Booking Inquiry"
            title={`Reserve ${pkg.title}`}
            description="Share your details and a consultant will confirm availability and pricing."
          />
          <Reveal className="mt-10">
            <div className="rounded-[2rem] bg-ivory p-2 sm:p-3">
              <BookingForm key={pkg.slug} defaultPackage={pkg.slug} id="package-booking" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related */}
      <section className="bg-ivory py-16 sm:py-20" aria-labelledby="related-title">
        <div className="container-x">
          <SectionHeading id="related-title" eyebrow="You May Also Like" title="Related Packages" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <PackageCard key={p.slug} pkg={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
