import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/site";

export function ServicesSection() {
  return (
    <section className="relative bg-white py-20 sm:py-28" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeading
          id="services-title"
          eyebrow="Our Services"
          title="Everything You Need, Beautifully Arranged"
          description="From sacred pilgrimages to island escapes, our services cover every step of your journey."
        />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={(i % 4) * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy/5 bg-ivory shadow-soft transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 hover:shadow-lift">
                  <div className="relative">
                    <SmartImage
                      src={s.image}
                      alt=""
                      wrapperClassName="aspect-[16/10]"
                      zoom
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent" aria-hidden />
                  </div>
                  <div className="relative flex flex-1 flex-col px-5 pb-6 pt-9">
                    <span className="absolute -top-7 left-5 grid h-14 w-14 place-items-center rounded-2xl bg-navy text-gold shadow-lift ring-4 ring-ivory transition-all duration-500 group-hover:bg-gold group-hover:text-navy">
                      <s.icon className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="text-xl font-semibold leading-snug text-navy">{s.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{s.description}</p>
                    <Link
                      to={s.to}
                      className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-bold text-royal after:absolute after:inset-0 after:content-[''] hover:text-navy"
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
                      <span className="sr-only"> about {s.title}</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
