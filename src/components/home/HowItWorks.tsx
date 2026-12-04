import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { steps } from "@/data/site";

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-sand py-20 sm:py-28" aria-labelledby="how-title">
      <div className="bg-islamic-navy pointer-events-none absolute inset-0 opacity-[0.04]" aria-hidden />
      <div className="container-x relative">
        <SectionHeading
          id="how-title"
          eyebrow="How It Works"
          title="Four Simple Steps to Your Journey"
          description="A clear, guided process — no complicated forms, no confusing terms."
        />

        <ol className="relative mt-16 grid gap-10 lg:grid-cols-4 lg:gap-6">
          {/* Horizontal line (desktop) */}
          <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-0.5 bg-navy/10 lg:block" aria-hidden>
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-gold to-royal"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            />
          </div>
          {/* Vertical line (mobile) */}
          <div className="absolute bottom-8 left-8 top-8 w-0.5 -translate-x-1/2 bg-navy/10 lg:hidden" aria-hidden>
            <motion.div
              className="h-full origin-top bg-gradient-to-b from-gold to-royal"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            />
          </div>

          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <Reveal delay={i * 0.12} className="flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                <div className="relative z-10 grid h-16 w-16 shrink-0 place-items-center rounded-full border-4 border-sand bg-navy text-gold shadow-lift">
                  <s.icon className="h-6 w-6" aria-hidden />
                  <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-gold text-xs font-extrabold text-navy">
                    {i + 1}
                  </span>
                </div>
                <div className="lg:mt-6">
                  <h3 className="text-xl font-semibold text-navy">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft lg:mx-auto lg:max-w-[16rem]">
                    {s.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
