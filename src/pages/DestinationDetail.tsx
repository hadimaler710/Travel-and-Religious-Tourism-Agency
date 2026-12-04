import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CalendarRange, FileCheck2, Flag, Sparkles, Tag } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { PackageCard } from "@/components/cards/PackageCard";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Lightbox } from "@/components/ui/Lightbox";
import { usePageMeta } from "@/hooks/usePageMeta";
import { destinations, getDestination } from "@/data/destinations";
import { packagesByDestination } from "@/data/packages";
import { formatPrice } from "@/lib/format";
import { CTASection } from "@/components/home/CTASection";
import NotFound from "./NotFound";

export default function DestinationDetail() {
  const { slug } = useParams();
  const d = getDestination(slug);
  const [lightbox, setLightbox] = useState<number | null>(null);
  usePageMeta(d ? `${d.name}, ${d.country}` : "Destination not found", d?.description);

  if (!d) return <NotFound />;
  const pkgs = packagesByDestination(d.slug);
  const gallery = [d.image, ...d.gallery];
  const others = destinations.filter((x) => x.slug !== d.slug).slice(0, 3);

  const facts = [
    { icon: Flag, label: "Country", value: d.country },
    { icon: Tag, label: "Category", value: d.category },
    { icon: CalendarRange, label: "Best time to visit", value: d.bestTime },
    { icon: FileCheck2, label: "Visa", value: "Requirements depend on nationality — we assist" },
  ];

  return (
    <>
      <PageHero
        eyebrow={d.category}
        title={
          <>
            {d.name}, <span className="text-gold">{d.country}</span>
          </>
        }
        subtitle={d.tagline + " — " + d.description}
        image={d.image}
        imageAlt={`${d.name}, ${d.country}`}
        crumbs={[{ label: "Home", to: "/" }, { label: "Destinations", to: "/destinations" }, { label: d.name }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button to={`/packages?destination=${d.slug}`} arrow>
            View {pkgs.length} Package{pkgs.length === 1 ? "" : "s"}
          </Button>
          <Button to="/contact?topic=Customized%20travel%20planning" variant="glass">
            Request Custom Trip
          </Button>
          <span className="ml-1 text-sm font-semibold text-white/85">
            {d.startingPrice ? `From ${formatPrice(d.startingPrice)} per person` : "Price on request"}
          </span>
        </div>
      </PageHero>

      {/* Overview */}
      <section className="bg-ivory py-16 sm:py-20" aria-labelledby="overview-title">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2 id="overview-title" className="text-3xl font-semibold text-navy sm:text-4xl">
              About {d.name}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{d.overview}</p>
            <h3 className="mt-9 text-xl font-semibold text-navy">Highlights</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {d.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 rounded-xl border border-navy/5 bg-white p-4 shadow-soft">
                  <Sparkles className="h-5 w-5 shrink-0 text-gold-dark" aria-hidden />
                  <span className="font-semibold text-navy">{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="space-y-4 rounded-3xl bg-navy p-7 text-white shadow-lift">
              <h3 className="font-display text-xl font-semibold">Destination at a glance</h3>
              {facts.map((f) => (
                <div key={f.label} className="flex gap-4 border-t border-white/10 pt-4">
                  <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-widest text-white/55">{f.label}</dt>
                    <dd className="mt-0.5 text-sm font-semibold">{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="gallery-title">
        <div className="container-x">
          <SectionHeading id="gallery-title" eyebrow="Gallery" title={`${d.name} in Pictures`} />
          <div className="mt-10 grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 lg:grid-cols-4">
            {gallery.slice(0, 5).map((src, i) => (
              <Reveal
                key={src}
                delay={i * 0.06}
                className={i === 0 ? "col-span-2 row-span-2" : i === 3 ? "lg:col-span-2" : ""}
              >
                <button
                  onClick={() => setLightbox(i)}
                  className="group relative block h-full w-full overflow-hidden rounded-2xl"
                  aria-label={`Open ${d.name} photo ${i + 1} in full view`}
                >
                  <SmartImage src={src} alt={`${d.name} photo ${i + 1}`} wrapperClassName="h-full w-full" zoom sizes="(min-width:1024px) 40vw, 50vw" />
                  <div className="absolute inset-0 bg-navy/0 transition-colors duration-500 group-hover:bg-navy/20" aria-hidden />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Lightbox
        images={gallery.map((src, i) => ({ src, alt: `${d.name} photo ${i + 1}` }))}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onChange={setLightbox}
      />

      {/* Packages */}
      <section className="bg-ivory py-16 sm:py-20" aria-labelledby="avail-title">
        <div className="container-x">
          <SectionHeading
            id="avail-title"
            eyebrow="Available Packages"
            title={`Travel Packages to ${d.name}`}
            description="Every package can be tailored — dates, hotels and add-ons."
          />
          {pkgs.length > 0 ? (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pkgs.map((p, i) => (
                <PackageCard key={p.slug} pkg={p} index={i} />
              ))}
            </div>
          ) : (
            <p className="mt-10 text-center text-ink-soft">
              No fixed packages yet — our consultants can design one for you.
            </p>
          )}
        </div>
      </section>

      {/* More destinations */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="more-title">
        <div className="container-x">
          <SectionHeading id="more-title" eyebrow="Keep Exploring" title="More Destinations You May Love" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-3">
            {others.map((o, i) => (
              <li key={o.slug}>
                <Reveal delay={i * 0.08}>
                  <Link
                    to={`/destinations/${o.slug}`}
                    className="group relative block h-56 overflow-hidden rounded-2xl shadow-soft"
                  >
                    <SmartImage src={o.image} alt="" wrapperClassName="absolute inset-0" zoom sizes="33vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 to-transparent" aria-hidden />
                    <p className="absolute bottom-4 left-5 font-display text-xl font-semibold text-white">
                      {o.name}
                      <span className="block text-xs font-sans font-semibold uppercase tracking-widest text-gold">{o.country}</span>
                    </p>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection image={d.gallery[0]} />
    </>
  );
}
