import { Quote, User } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { testimonials } from "@/data/site";

export function Testimonials() {
  return (
    <section className="relative bg-ivory py-20 sm:py-28" aria-labelledby="testi-title">
      <div className="container-x">
        <SectionHeading
          id="testi-title"
          eyebrow="Testimonials"
          title="Words From Our Travelers"
          description={
            <>
              <span className="placeholder-chip">Demonstration content</span> — sample layout only. Replace with real,
              verified customer reviews before launch.
            </>
          }
        />

        <ul className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
          {testimonials.map((t, i) => (
            <li key={i} className="w-[85%] shrink-0 snap-center sm:w-auto">
              <Reveal delay={i * 0.1} className="h-full">
                <figure className="relative flex h-full flex-col rounded-3xl border border-navy/5 bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                  <Quote className="absolute right-6 top-6 h-10 w-10 text-gold/25" aria-hidden />
                  <span className="absolute -top-3 left-7 rounded-full bg-navy px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-gold">
                    Demo content
                  </span>
                  <Stars rating={t.rating} />
                  <blockquote className="mt-5 flex-1 text-[0.98rem] leading-relaxed text-ink">{t.text}</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-navy/10 pt-5">
                    <span
                      className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-navy to-royal text-white"
                      aria-label="Profile image placeholder"
                    >
                      <User className="h-5 w-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-semibold text-navy">
                        <span className="placeholder-chip">[{t.name}]</span>
                      </span>
                      <span className="mt-0.5 block text-xs text-muted">{t.trip}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
