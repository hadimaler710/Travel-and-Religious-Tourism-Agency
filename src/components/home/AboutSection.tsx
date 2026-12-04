import { BadgeCheck, Headset, HeartHandshake, Users } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { missionVision } from "@/data/site";
import { IMG } from "@/lib/images";

const commitments = [
  { icon: HeartHandshake, title: "Committed to your satisfaction", text: "Every itinerary is built around your comfort, budget and expectations." },
  { icon: Users, title: "Experienced travel consultants", text: "Advisors who know leisure travel and sacred journeys inside out." },
  { icon: Headset, title: "Professional travel assistance", text: "From documents to departure to return — support you can reach." },
];

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-ivory py-20 sm:py-28" aria-labelledby="about-title">
      <div className="bg-islamic-navy pointer-events-none absolute -right-24 top-10 h-96 w-96 opacity-[0.05] [mask-image:radial-gradient(circle,black,transparent_70%)]" aria-hidden />
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Photography */}
        <Reveal x={-24} y={0} className="relative mx-auto w-full max-w-xl">
          <div className="relative pb-16 pr-10 sm:pr-16">
            <SmartImage
              src={IMG.consultantA}
              alt="Travel consultant advising a client at our agency"
              wrapperClassName="aspect-[4/5] rounded-[2rem] shadow-lift"
              sizes="(min-width: 1024px) 40vw, 90vw"
            />
            <div className="absolute -bottom-0 right-0 w-[52%] overflow-hidden rounded-3xl border-[6px] border-ivory shadow-lift">
              <SmartImage
                src={IMG.nabawiDomes}
                alt="Green domes and minarets of Masjid an-Nabawi in Madinah"
                wrapperClassName="aspect-[4/5]"
                sizes="25vw"
              />
            </div>
            <div className="absolute -left-3 bottom-24 hidden rounded-2xl bg-navy px-5 py-4 text-white shadow-lift sm:block">
              <p className="font-display text-3xl font-semibold text-gold">1 : 1</p>
              <p className="mt-0.5 text-xs font-semibold uppercase tracking-widest text-white/75">
                Personal consultant
              </p>
            </div>
            <div
              className="absolute -left-6 -top-6 -z-10 h-40 w-40 rounded-3xl border border-gold/50"
              aria-hidden
            />
          </div>
        </Reveal>

        {/* Content */}
        <div>
          <SectionHeading
            id="about-title"
            align="left"
            eyebrow="About Us"
            title="Making Every Journey Meaningful."
            description="Based in France, we help travellers plan holidays and meaningful journeys, including Hajj and Umrah. We bring a personal approach to each itinerary, with clear communication and careful attention to the details."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[missionVision.mission, missionVision.vision].map((m, i) => (
              <Reveal key={m.title} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-navy/5 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/50">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-navy text-gold">
                    <m.icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-navy">{m.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <ul className="mt-8 space-y-4">
            {commitments.map((c, i) => (
              <Reveal key={c.title} delay={0.1 + i * 0.08}>
                <li className="flex gap-4">
                  <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-dark">
                    <c.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="font-semibold text-navy">{c.title}</p>
                    <p className="text-sm text-ink-soft">{c.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.3} className="mt-9 flex flex-wrap items-center gap-4">
            <Button to="/about" arrow>
              Learn More About Us
            </Button>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft">
              <BadgeCheck className="h-5 w-5 text-gold-dark" aria-hidden /> Clear terms, always in writing
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
