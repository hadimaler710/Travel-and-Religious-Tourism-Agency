import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { Button } from "@/components/ui/Button";
import { IMG } from "@/lib/images";

export function CTASection({ image = IMG.planeCloud }: { image?: string }) {
  return (
    <section className="bg-ivory px-4 pb-20 sm:px-6 sm:pb-28" aria-labelledby="cta-title">
      <Reveal className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy text-white shadow-lift">
        <SmartImage src={image} alt="" wrapperClassName="absolute inset-0 -z-20" sizes="100vw" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900/95 via-navy/85 to-navy/60" aria-hidden />
        <div className="bg-islamic-gold absolute inset-0 -z-10 opacity-[0.07]" aria-hidden />
        <div className="grid gap-8 px-6 py-14 sm:px-12 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:px-16">
          <div>
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-gold">
              <span className="h-px w-8 bg-gold" aria-hidden /> Start planning
            </p>
            <h2 id="cta-title" className="mt-4 text-3xl font-semibold leading-tight sm:text-5xl">
              Your Next Great Journey Starts Here.
            </h2>
            <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
              Let our team help you plan a journey worth remembering.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <Button to="/contact" size="lg" arrow className="flex-1">
              Contact Our Team
            </Button>
            <Button to="/packages" variant="glass" size="lg" className="flex-1">
              Explore Packages
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
