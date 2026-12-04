import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { destinations } from "@/data/destinations";

const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

export function DestinationsSection() {
  const featured = destinations.filter((d) => d.featured);
  return (
    <section className="relative bg-ivory py-20 sm:py-28" aria-labelledby="dest-title">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="dest-title"
            align="left"
            eyebrow="Featured Destinations"
            title="Discover Places That Stay With You"
            description="Handpicked cities, coasts and mountain escapes — each with carefully planned packages."
          />
          <Reveal>
            <Button to="/destinations" variant="outline" arrow>
              View All Destinations
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:gap-6">
          {featured.map((d, i) => (
            <DestinationCard
              key={d.slug}
              destination={d}
              index={i}
              className={`h-[26rem] sm:h-[28rem] lg:h-[30rem] ${spans[i] ?? "lg:col-span-6"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
