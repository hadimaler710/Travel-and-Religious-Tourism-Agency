import { usePageMeta } from "@/hooks/usePageMeta";
import { Hero } from "@/components/home/Hero";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { DestinationsSection } from "@/components/home/DestinationsSection";
import { HajjUmrahSection } from "@/components/home/HajjUmrahSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Testimonials } from "@/components/home/Testimonials";
import { CTASection } from "@/components/home/CTASection";

export default function Home() {
  usePageMeta(
    "",
    "Premium travel & pilgrimage agency — Hajj and Umrah packages, international holidays, visa assistance, flights and hotels. Your Journey, Our Responsibility.",
  );
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <DestinationsSection />
      <HajjUmrahSection />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <CTASection />
    </>
  );
}
