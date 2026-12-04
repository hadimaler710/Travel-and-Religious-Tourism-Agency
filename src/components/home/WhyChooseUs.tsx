import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { stats, whyChoose } from "@/data/site";
import { IMG } from "@/lib/images";

export function WhyChooseUs() {
  return (
    <section className="relative bg-white py-20 sm:py-28" aria-labelledby="why-title">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="why-title"
            align="left"
            eyebrow="Why Choose Us"
            title="Travel With People Who Genuinely Care"
            description="Our reputation is built one journey at a time — on reliable arrangements, honest advice and warm, personal service."
          />
          <Reveal delay={0.1} className="relative mt-9">
            <SmartImage
              src={IMG.familyB}
              alt="A mother and daughter smiling at the airport, ready to travel"
              wrapperClassName="aspect-[16/11] rounded-3xl shadow-lift"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-navy-900/50 to-transparent" aria-hidden />
            <dl className="absolute inset-x-4 -bottom-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-navy/10 shadow-lift sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-white px-3 py-3.5 text-center">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-2xl font-semibold text-navy">{s.value}</span>
                    <span className="mt-0.5 block text-[0.65rem] font-semibold uppercase leading-tight tracking-wider text-ink-soft">
                      {s.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <div className="h-8 sm:h-6" />
        </div>

        <ul className="grid gap-5 sm:grid-cols-2">
          {whyChoose.map((w, i) => (
            <li key={w.title}>
              <Reveal delay={(i % 2) * 0.1} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-2xl border border-navy/5 bg-ivory p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:bg-white hover:shadow-lift">
                  <span className="absolute right-4 top-3 font-display text-6xl font-semibold text-navy/[0.05] transition-colors group-hover:text-gold/20">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy text-gold transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
                    <w.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold leading-snug text-navy">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
