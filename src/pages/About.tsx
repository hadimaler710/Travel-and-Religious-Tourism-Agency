import { Award, User } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/home/CTASection";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { Val } from "@/components/ui/Val";
import { usePageMeta } from "@/hooks/usePageMeta";
import { company, missionVision, stats, team, values } from "@/data/site";
import { IMG } from "@/lib/images";

export default function About() {
  usePageMeta("About Us", "Discover Safar Noor, a France-based travel and pilgrimage agency planning holidays, Hajj and Umrah journeys.");
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Making Every Journey Meaningful."
        subtitle="Based in France, we plan holidays and pilgrimage journeys with care, clear communication and attention to detail."
        image={IMG.consultantC}
        crumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]}
      />

      {/* Story */}
      <section className="bg-ivory py-20 sm:py-28" aria-labelledby="story-title">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              id="story-title"
              align="left"
              eyebrow="Our Story"
              title="Built on Trust, One Journey at a Time"
            />
            <Reveal delay={0.1} className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>
                {company.name} is based in France and helps travellers organise holidays and pilgrimage journeys.
                We believe travel arrangements should be handled with care, clear communication and the same
                attention we would give to our own journeys.
              </p>
              <p>
                Today we organise Hajj and Umrah programmes, family holidays, honeymoons and customised itineraries —
                always with transparent pricing, comfortable accommodation and consultants who truly listen.
              </p>
            </Reveal>
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-white p-4 text-center shadow-soft">
                  <dd className="font-display text-3xl font-semibold text-navy">{s.value}</dd>
                  <dt className="mt-1 text-[0.68rem] font-semibold uppercase leading-tight tracking-wider text-ink-soft">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <Reveal x={24} y={0} className="relative">
            <div className="grid grid-cols-5 gap-4">
              <SmartImage
                src={IMG.consultantA}
                alt="Consultant guiding a traveller through itinerary options"
                wrapperClassName="col-span-3 aspect-[3/4] rounded-3xl shadow-lift"
                sizes="30vw"
              />
              <div className="col-span-2 flex flex-col gap-4">
                <SmartImage src={IMG.nabawiSunset} alt="Minarets of Masjid an-Nabawi at sunset" wrapperClassName="flex-1 rounded-3xl shadow-soft" sizes="20vw" />
                <SmartImage src={IMG.maldivesVillas} alt="Overwater villas in the Maldives" wrapperClassName="flex-1 rounded-3xl shadow-soft" sizes="20vw" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24" aria-label="Mission and vision">
        <div className="bg-islamic-gold pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden />
        <div className="container-x relative grid gap-6 md:grid-cols-2">
          {[missionVision.mission, missionVision.vision].map((m, i) => (
            <Reveal key={m.title} delay={i * 0.12}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.05] p-8 backdrop-blur-sm sm:p-10">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold text-navy">
                  <m.icon className="h-7 w-7" aria-hidden />
                </span>
                <h2 className="mt-6 text-3xl font-semibold">{m.title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-white/80">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="values-title">
        <div className="container-x">
          <SectionHeading id="values-title" eyebrow="Company Values" title="The Principles We Travel By" />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 0.07} className="h-full">
                  <div className="group h-full rounded-2xl border border-navy/5 bg-ivory p-6 text-center transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 hover:bg-white hover:shadow-lift">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-navy text-gold transition-transform duration-500 group-hover:rotate-6">
                      <v.icon className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-navy">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{v.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Team */}
      <section className="bg-ivory py-20 sm:py-28" aria-labelledby="team-title">
        <div className="container-x">
          <SectionHeading
            id="team-title"
            eyebrow="Our Team"
            title="Meet the People Behind Your Journey"
            description={
              <>
                <span className="placeholder-chip">Placeholder profiles</span> — replace with real team members and photos.
              </>
            }
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <li key={i}>
                <Reveal delay={i * 0.08}>
                  <article className="group overflow-hidden rounded-3xl border border-navy/5 bg-white text-center shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                    <div className="bg-islamic-gold relative grid aspect-[4/3] place-items-center bg-gradient-to-br from-navy to-royal">
                      <div className="absolute inset-0 bg-gradient-to-br from-navy to-royal opacity-95" aria-hidden />
                      <span className="relative grid h-24 w-24 place-items-center rounded-full border-2 border-gold/60 bg-white/10 text-gold transition-transform duration-500 group-hover:scale-110">
                        <User className="h-10 w-10" aria-hidden />
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-lg font-semibold text-navy">
                        <Val>{m.name}</Val>
                      </h3>
                      <p className="mt-1 text-sm text-ink-soft">{m.role}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mx-auto mt-14 flex max-w-2xl items-center gap-4 rounded-2xl border border-gold/40 bg-white p-5 shadow-soft">
            <Award className="h-9 w-9 shrink-0 text-gold-dark" aria-hidden />
            <div>
              <p className="font-semibold text-navy">Licences &amp; memberships</p>
              <p className="text-sm text-ink-soft">
                <Val>{company.licence}</Val>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection image={IMG.haramNight} />
    </>
  );
}
