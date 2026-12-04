import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Val } from "@/components/ui/Val";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { usePageMeta } from "@/hooks/usePageMeta";
import { company } from "@/data/site";
import { IMG } from "@/lib/images";
import { whatsappLink } from "@/lib/format";

export default function Contact() {
  usePageMeta("Contact Us", "Contact our travel consultants by phone, email or WhatsApp — or send us a message and we will reply promptly.");
  const [params] = useSearchParams();
  const topic = params.get("topic") ?? "";
  const [mapLoaded, setMapLoaded] = useState(false);

  const cards = [
    {
      icon: Phone,
      title: "Call us",
      body: (
        <a href={`tel:${company.phoneRaw}`} className="font-semibold text-royal hover:underline">
          {company.phone}
        </a>
      ),
    },
    {
      icon: Mail,
      title: "Email us",
      body: (
        <a href={`mailto:${company.email}`} className="break-all font-semibold text-royal hover:underline">
          {company.email}
        </a>
      ),
    },
    {
      icon: MapPin,
      title: "Visit our office",
      body: (
        <address className="not-italic text-ink-soft">
          {company.address.map((l) => (
            <span key={l} className="block">
              <Val>{l}</Val>
            </span>
          ))}
        </address>
      ),
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="We’d Love to Hear From You"
        subtitle="Questions about a package, a visa or a custom itinerary? Reach out — a consultant will respond promptly."
        image={IMG.consultantB}
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      />

      <section className="bg-ivory py-16 sm:py-20" aria-label="Contact details and form">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.25fr]">
          <div className="space-y-5">
            {cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.07}>
                <div className="flex gap-4 rounded-2xl border border-navy/5 bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-gold/50">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy text-gold">
                    <c.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display text-lg font-semibold text-navy">{c.title}</h2>
                    <div className="mt-1 text-sm">{c.body}</div>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <div className="rounded-2xl bg-[#25D366] p-5 text-navy shadow-soft">
                <div className="flex items-center gap-3">
                  <WhatsAppIcon className="h-8 w-8" />
                  <div>
                    <h2 className="font-display text-lg font-semibold">WhatsApp</h2>
                    <p className="text-sm">Fast answers from a real consultant.</p>
                  </div>
                </div>
                <Button href={whatsappLink()} variant="navy" size="sm" className="mt-4 w-full">
                  Start a WhatsApp chat
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="rounded-2xl border border-navy/5 bg-white p-5 shadow-soft">
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-navy">
                  <Clock className="h-5 w-5 text-gold-dark" aria-hidden /> Business hours
                </h2>
                <dl className="mt-3 divide-y divide-navy/10 text-sm">
                  {company.hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-3 py-2.5">
                      <dt className="font-semibold text-navy">{h.day}</dt>
                      <dd className="text-ink-soft">{h.time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 text-xs text-muted">Hours are editable placeholders.</p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ContactForm defaultTopic={topic} />
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="map-title">
        <div className="container-x">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 id="map-title" className="text-3xl font-semibold text-navy">
                  Find our office
                </h2>
                <p className="mt-1 text-ink-soft">Map location is an editable placeholder (set in the company settings).</p>
              </div>
              <Button
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`}
                variant="outline"
                size="sm"
              >
                Open in Google Maps <ExternalLink className="h-4 w-4" aria-hidden />
              </Button>
            </div>
            <div className="relative h-[22rem] overflow-hidden rounded-3xl border border-navy/10 bg-sand shadow-soft sm:h-[28rem]">
              {!mapLoaded && <div className="shimmer absolute inset-0" aria-hidden />}
              <iframe
                title={`Map showing ${company.mapQuery}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setMapLoaded(true)}
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
