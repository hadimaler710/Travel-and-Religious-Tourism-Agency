import { Info, Landmark, MoonStar } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ReligiousPackageCard } from "@/components/cards/ReligiousPackageCard";
import { religiousPackages } from "@/data/packages";
import { IMG } from "@/lib/images";

const tiles = [
  { src: IMG.haramAerial, label: "Masjid al-Haram", alt: "Aerial view of Masjid al-Haram in Makkah", cls: "col-span-2 row-span-2" },
  { src: IMG.kaabaClose, label: "The Kaaba", alt: "The Kaaba surrounded by worshippers", cls: "" },
  { src: IMG.nabawiDomes, label: "Masjid an-Nabawi", alt: "Green domes of Masjid an-Nabawi in Madinah", cls: "" },
  { src: IMG.makkahSkyline, label: "Makkah", alt: "The Makkah skyline", cls: "" },
  { src: IMG.nabawiSunset, label: "Madinah", alt: "Minarets of Madinah at sunset", cls: "" },
];

export function HajjUmrahSection() {
  return (
    <section
      id="hajj-umrah"
      className="relative overflow-hidden bg-navy py-20 text-white sm:py-28"
      aria-labelledby="hajj-title"
    >
      <div className="bg-islamic-gold pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-navy-900/60 to-transparent" aria-hidden />
      <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-royal/30 blur-3xl" aria-hidden />

      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              id="hajj-title"
              align="left"
              tone="dark"
              eyebrow="Hajj & Umrah"
              title="A Peaceful Path to the Holy Cities"
              description="Focus on worship while we take care of the rest — visas, flights, accommodation near the holy sites and caring guidance in Makkah and Madinah."
            />
            <Reveal delay={0.15}>
              <ul className="mt-8 space-y-4 text-white/85">
                {[
                  { icon: MoonStar, t: "Umrah in three comfort levels", d: "Economy, Standard and Premium — choose the pace and proximity that suits you." },
                  { icon: Landmark, t: "Guided Hajj programmes", d: "Experienced guides and a dedicated operations team through every ritual." },
                ].map((i) => (
                  <li key={i.t} className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gold/40 bg-gold/10 text-gold">
                      <i.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-semibold text-white">{i.t}</p>
                      <p className="text-sm text-white/70">{i.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button to="/hajj-umrah" arrow>
                  Explore Hajj &amp; Umrah
                </Button>
                <Button to="/hajj-umrah?s=requirements" variant="glass">
                  Travel Requirements
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Photo mosaic */}
          <Reveal delay={0.1}>
            <div className="grid auto-rows-[7.5rem] grid-cols-3 gap-3 sm:auto-rows-[9.5rem] sm:gap-4">
              {tiles.map((t) => (
                <figure
                  key={t.label}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 ${t.cls}`}
                >
                  <SmartImage src={t.src} alt={t.alt} wrapperClassName="h-full w-full" zoom sizes="(min-width: 1024px) 28vw, 60vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent" aria-hidden />
                  <figcaption className="absolute bottom-2.5 left-3 text-xs font-bold tracking-wide text-white sm:text-sm">
                    {t.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <div className="on-dark flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold/[0.07] p-4 text-sm text-white/85 sm:items-center">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold sm:mt-0" aria-hidden />
            <p>
              Hotel names, flights, durations and prices shown as <span className="placeholder-chip">[bracketed]</span>{" "}
              are <strong>editable placeholders</strong> until confirmed by the agency — nothing here is a final offer.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {religiousPackages.map((p, i) => (
            <ReligiousPackageCard key={p.slug} pkg={p} tone="dark" index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
