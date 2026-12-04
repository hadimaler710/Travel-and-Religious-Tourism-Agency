import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  BedDouble,
  Camera,
  ChevronDown,
  CircleHelp,
  FileText,
  HeartPulse,
  IdCard,
  Info,
  Landmark,
  MoonStar,
  Plane,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ReligiousPackageCard } from "@/components/cards/ReligiousPackageCard";
import { BookingForm } from "@/components/forms/BookingForm";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { usePageMeta } from "@/hooks/usePageMeta";
import { faqs } from "@/data/site";
import { packages } from "@/data/packages";
import { IMG } from "@/lib/images";
import { cn } from "@/utils/cn";

const sections = [
  { id: "umrah", label: "Umrah" },
  { id: "hajj", label: "Hajj" },
  { id: "requirements", label: "Requirements" },
  { id: "accommodation", label: "Accommodation" },
  { id: "assistance", label: "Booking assistance" },
  { id: "faq", label: "FAQ" },
];

const umrahSteps = [
  { t: "Ihram", d: "Enter the sacred state at the Miqat with the intention for Umrah." },
  { t: "Tawaf", d: "Circumambulate the Kaaba seven times in Masjid al-Haram." },
  { t: "Sa'i", d: "Walk between the hills of Safa and Marwah seven times." },
  { t: "Halq / Taqsir", d: "Shave or trim the hair to complete your Umrah." },
];

const hajjSteps = [
  { t: "8 Dhul Hijjah", d: "Enter Ihram and travel to Mina for prayer and rest." },
  { t: "9 Dhul Hijjah", d: "The Day of Arafah — stand in prayer, then proceed to Muzdalifah." },
  { t: "10 Dhul Hijjah", d: "Stoning of Jamarat, sacrifice, Halq/Taqsir and Tawaf al-Ifadah." },
  { t: "11 – 13 Dhul Hijjah", d: "Days of Tashreeq in Mina, then the Farewell Tawaf." },
];

const requirements = [
  { icon: IdCard, t: "Valid passport", d: "With the validity period required by the authorities at the time of travel. We will confirm the exact rule for your nationality." },
  { icon: FileText, t: "Visa application", d: "Our team prepares and checks your application. Final approval rests with the issuing authorities." },
  { icon: Camera, t: "Photographs & forms", d: "Recent passport-style photographs and completed forms as requested by your consultant." },
  { icon: HeartPulse, t: "Health requirements", d: "Any vaccinations or health documents currently required will be shared before you book." },
  { icon: Users, t: "Special categories", d: "Rules for women travellers, minors and elderly pilgrims are set by the authorities — we will guide you." },
  { icon: Plane, t: "Travel documents", d: "Flight tickets, hotel vouchers and your programme are issued in good time before departure." },
];

const accommodationTiers = [
  { tier: "Economy", makkah: "[Makkah hotel — to be confirmed]", madinah: "[Madinah hotel — to be confirmed]", distance: "[Distance to Haram — to be confirmed]" },
  { tier: "Standard", makkah: "[Makkah hotel — to be confirmed]", madinah: "[Madinah hotel — to be confirmed]", distance: "[Distance to Haram — to be confirmed]" },
  { tier: "Premium", makkah: "[Makkah hotel — to be confirmed]", madinah: "[Madinah hotel — to be confirmed]", distance: "[Distance to Haram — to be confirmed]" },
];

export default function HajjUmrah() {
  usePageMeta(
    "Hajj & Umrah Packages",
    "Economy, Standard and Premium Umrah packages and guided Hajj programmes with visa assistance, accommodation and caring support.",
  );
  const [params] = useSearchParams();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const target = params.get("s");

  useEffect(() => {
    if (!target) return;
    const t = setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 450);
    return () => clearTimeout(t);
  }, [target]);

  const umrah = packages.filter((p) => p.category === "Umrah");
  const hajj = packages.filter((p) => p.category === "Hajj");

  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <>
      <PageHero
        eyebrow="Hajj & Umrah"
        title="Journeys of Faith, Carried Out With Care"
        subtitle="Dependable Umrah and Hajj programmes — from visa to return — so you can devote yourself to worship."
        image={IMG.haramAerial}
        imageAlt="Aerial view of Masjid al-Haram and the Kaaba"
        crumbs={[{ label: "Home", to: "/" }, { label: "Hajj & Umrah" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => jump("umrah")} arrow>
            Umrah Packages
          </Button>
          <Button onClick={() => jump("hajj")} variant="glass">
            Hajj Packages
          </Button>
        </div>
      </PageHero>

      {/* Sticky in-page nav */}
      <div className="sticky top-[4.5rem] z-30 border-b border-navy/10 bg-white/90 backdrop-blur-xl lg:top-20">
        <nav aria-label="On this page" className="container-x no-scrollbar flex gap-1 overflow-x-auto py-2">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => jump(s.id)}
              className="min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold text-navy transition-colors hover:bg-gold/20"
            >
              {s.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Intro */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            { id: "umrah", icon: MoonStar, title: "Umrah", img: IMG.tawaf, text: "The lesser pilgrimage, available throughout the year. Choose between Economy, Standard and Premium programmes." },
            { id: "hajj", icon: Landmark, title: "Hajj", img: IMG.kaabaClose, text: "The great pilgrimage, performed in Dhul Hijjah. Guided programmes with full logistical and spiritual support." },
          ].map((c, i) => (
            <Reveal key={c.id} delay={i * 0.1}>
              <button
                onClick={() => jump(c.id)}
                className="group relative block h-72 w-full overflow-hidden rounded-3xl text-left shadow-soft sm:h-80"
              >
                <SmartImage src={c.img} alt="" wrapperClassName="absolute inset-0" zoom sizes="50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/95 via-navy-900/50 to-navy-900/10" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <c.icon className="h-8 w-8 text-gold" aria-hidden />
                  <h2 className="mt-3 text-3xl font-semibold">{c.title}</h2>
                  <p className="mt-2 max-w-md text-sm text-white/80">{c.text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold">
                    View {c.title} packages <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-1" aria-hidden />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Umrah */}
      <section id="umrah" className="relative scroll-mt-32 overflow-hidden bg-navy py-20 text-white sm:py-24" aria-labelledby="umrah-title">
        <div className="bg-islamic-gold pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden />
        <div className="container-x relative">
          <SectionHeading
            id="umrah-title"
            tone="dark"
            eyebrow="Umrah Packages"
            title="Three Ways to Perform Umrah"
            description="Every programme includes visa assistance, flights, accommodation and a consultant at your side."
          />
          <div className="on-dark mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-gold/30 bg-gold/[0.07] p-4 text-sm text-white/85">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
            <p>
              Details marked <span className="placeholder-chip">[in brackets]</span> are editable placeholders. Please do not
              treat them as a final offer.
            </p>
          </div>

          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Steps of Umrah">
            {umrahSteps.map((s, i) => (
              <li key={s.t}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                    <span className="font-display text-4xl font-semibold text-gold/70">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 text-xl font-semibold">{s.t}</h3>
                    <p className="mt-1.5 text-sm text-white/70">{s.d}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {umrah.map((p, i) => (
              <ReligiousPackageCard key={p.slug} pkg={p} tone="dark" index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Hajj */}
      <section id="hajj" className="scroll-mt-32 bg-ivory py-20 sm:py-24" aria-labelledby="hajj-title">
        <div className="container-x">
          <SectionHeading
            id="hajj-title"
            eyebrow="Hajj Packages"
            title="Guided Hajj, Supported at Every Stage"
            description="Official quotas, dates and categories vary each year. Our team keeps you informed from registration to return."
          />
          <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <h3 className="font-display text-2xl font-semibold text-navy">The days of Hajj</h3>
              <ol className="relative mt-6 space-y-5 before:absolute before:bottom-2 before:left-[0.95rem] before:top-2 before:w-px before:bg-gold/50">
                {hajjSteps.map((s, i) => (
                  <li key={s.t} className="relative pl-12">
                    <span className="absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-full bg-navy text-xs font-bold text-gold">
                      {i + 1}
                    </span>
                    <Reveal delay={i * 0.08}>
                      <p className="font-display text-lg font-semibold text-navy">{s.t}</p>
                      <p className="text-sm text-ink-soft">{s.d}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
            <div className="grid gap-6">
              {hajj.map((p, i) => (
                <ReligiousPackageCard key={p.slug} pkg={p} tone="light" index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section id="requirements" className="scroll-mt-32 bg-white py-20 sm:py-24" aria-labelledby="req-title">
        <div className="container-x">
          <SectionHeading
            id="req-title"
            eyebrow="Travel Requirements"
            title="Documents & Preparation"
            description="Requirements are set by the authorities and can change. Your consultant will confirm the latest rules before you book."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {requirements.map((r, i) => (
              <li key={r.t}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <div className="h-full rounded-2xl border border-navy/5 bg-ivory p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-soft">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-gold">
                      <r.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-xl font-semibold text-navy">{r.t}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{r.d}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Accommodation */}
      <section id="accommodation" className="scroll-mt-32 bg-ivory py-20 sm:py-24" aria-labelledby="acc-title">
        <div className="container-x">
          <SectionHeading
            id="acc-title"
            eyebrow="Accommodation"
            title="Stay Close to the Holy Sites"
            description="Hotel names and distances will be published here once confirmed by the agency."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[
              { city: "Makkah", img: IMG.makkahTower, alt: "Abraj Al Bait clock tower overlooking Masjid al-Haram" },
              { city: "Madinah", img: IMG.nabawiCourtyard, alt: "Courtyard of Masjid an-Nabawi in Madinah" },
            ].map((c, i) => (
              <Reveal key={c.city} delay={i * 0.1}>
                <figure className="group relative h-64 overflow-hidden rounded-3xl shadow-soft">
                  <SmartImage src={c.img} alt={c.alt} wrapperClassName="absolute inset-0" zoom sizes="50vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 to-transparent" aria-hidden />
                  <figcaption className="absolute bottom-5 left-6 flex items-center gap-3 text-white">
                    <BedDouble className="h-6 w-6 text-gold" aria-hidden />
                    <span className="font-display text-2xl font-semibold">Stay in {c.city}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <div className="overflow-x-auto rounded-2xl border border-navy/5 bg-white shadow-soft">
              <table className="w-full min-w-[40rem] text-left text-sm">
                <caption className="sr-only">Accommodation by package tier</caption>
                <thead className="bg-navy text-white">
                  <tr>
                    {["Tier", "Makkah", "Madinah", "Distance to Haram"].map((h) => (
                      <th key={h} scope="col" className="px-5 py-4 text-xs font-bold uppercase tracking-widest">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/10">
                  {accommodationTiers.map((t) => (
                    <tr key={t.tier}>
                      <th scope="row" className="px-5 py-4 font-display text-lg font-semibold text-navy">
                        {t.tier}
                      </th>
                      <td className="px-5 py-4"><span className="placeholder-chip">{t.makkah}</span></td>
                      <td className="px-5 py-4"><span className="placeholder-chip">{t.madinah}</span></td>
                      <td className="px-5 py-4"><span className="placeholder-chip">{t.distance}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Booking assistance */}
      <section id="assistance" className="relative scroll-mt-32 overflow-hidden bg-navy py-20 text-white sm:py-24" aria-labelledby="assist-title">
        <div className="bg-islamic-gold pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden />
        <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div>
            <SectionHeading
              id="assist-title"
              align="left"
              tone="dark"
              eyebrow="Booking Assistance"
              title="Let Us Guide You Through Every Step"
              description="Tell us about your intention to travel and a consultant experienced in Hajj and Umrah will call you."
            />
            <ul className="mt-8 space-y-4">
              {["Free consultation — no obligation", "Help comparing Economy, Standard and Premium options", "Visa and document checks", "Support for elderly travellers and families"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-white/85">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold text-navy">✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <BookingForm defaultPackage="standard-umrah" tone="dark" id="hajj-booking" />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-32 bg-ivory py-20 sm:py-24" aria-labelledby="faq-title">
        <div className="container-x max-w-3xl">
          <SectionHeading id="faq-title" eyebrow="FAQ" title="Frequently Asked Questions" />
          <ul className="mt-12 space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <li key={f.q} className={cn("overflow-hidden rounded-2xl border bg-white transition-colors", open ? "border-gold/60 shadow-soft" : "border-navy/5")}>
                  <h3>
                    <button
                      onClick={() => setOpenFaq(open ? null : i)}
                      aria-expanded={open}
                      aria-controls={`faq-${i}`}
                      className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                    >
                      <span className="flex items-center gap-3 font-display text-lg font-semibold text-navy">
                        <CircleHelp className="h-5 w-5 shrink-0 text-gold-dark" aria-hidden /> {f.q}
                      </span>
                      <ChevronDown className={cn("h-5 w-5 shrink-0 text-navy transition-transform duration-300", open && "rotate-180")} aria-hidden />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`faq-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="px-5 pb-5 pl-14 leading-relaxed text-ink-soft sm:px-6 sm:pl-14">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
