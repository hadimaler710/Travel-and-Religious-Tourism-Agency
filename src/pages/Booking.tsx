import { useSearchParams } from "react-router-dom";
import { CalendarCheck, Headset, ShieldCheck, Wallet } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { BookingForm } from "@/components/forms/BookingForm";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { usePageMeta } from "@/hooks/usePageMeta";
import { getPackage } from "@/data/packages";
import { company } from "@/data/site";
import { IMG } from "@/lib/images";
import { whatsappLink } from "@/lib/format";

const assurances = [
  { icon: Wallet, title: "No payment needed", text: "Submitting an inquiry is free and carries no obligation." },
  { icon: Headset, title: "Personal follow-up", text: "A consultant contacts you to confirm every detail." },
  { icon: ShieldCheck, title: "Clear written terms", text: "Price, inclusions and conditions confirmed in writing." },
  { icon: CalendarCheck, title: "Flexible planning", text: "Dates, hotels and routes can be tailored to you." },
];

export default function Booking() {
  usePageMeta("Book Your Journey", "Send a booking inquiry for any travel, Hajj or Umrah package. No payment required.");
  const [params] = useSearchParams();
  const slug = params.get("package") ?? "";
  const pkg = getPackage(slug);
  const travelers = Number(params.get("travelers"));

  return (
    <>
      <PageHero
        eyebrow="Booking Inquiry"
        title="Begin Planning Your Journey"
        subtitle="Tell us what you have in mind and a consultant will take care of the rest."
        image={IMG.planeSunset}
        crumbs={[{ label: "Home", to: "/" }, { label: "Book" }]}
        compact
      />
      <section className="bg-ivory py-14 sm:py-20" aria-label="Booking inquiry">
        <div className="container-x grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <BookingForm
              key={slug}
              defaultPackage={pkg ? pkg.slug : ""}
              defaultTravelers={travelers >= 1 && travelers <= 50 ? travelers : 2}
              defaultDate={params.get("date") ?? ""}
            />
          </Reveal>
          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.1}>
              <div className="rounded-3xl bg-navy p-7 text-white shadow-lift">
                <h2 className="text-2xl font-semibold">What happens next?</h2>
                <ul className="mt-5 space-y-5">
                  {assurances.map((a) => (
                    <li key={a.title} className="flex gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold">
                        <a.icon className="h-5 w-5" aria-hidden />
                      </span>
                      <div>
                        <p className="font-semibold">{a.title}</p>
                        <p className="text-sm text-white/70">{a.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="rounded-3xl border border-navy/5 bg-white p-6 shadow-soft">
                <p className="font-display text-xl font-semibold text-navy">Prefer to talk?</p>
                <p className="mt-1 text-sm text-ink-soft">
                  Call {company.phone} or message us directly on WhatsApp.
                </p>
                <Button href={whatsappLink()} className="mt-4 w-full !bg-[#25D366] !shadow-none hover:!bg-[#3be07f]">
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp a consultant
                </Button>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
