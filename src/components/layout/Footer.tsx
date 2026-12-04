import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon, socialIconMap } from "@/components/ui/SocialIcons";
import { Val } from "@/components/ui/Val";
import { company, services } from "@/data/site";
import { whatsappLink } from "@/lib/format";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Destinations", to: "/destinations" },
  { label: "Travel Packages", to: "/packages" },
  { label: "Hajj & Umrah", to: "/hajj-umrah" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
  { label: "Book a Journey", to: "/book" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-900 text-white/75">
      <div className="bg-islamic-gold pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden />
      <div className="relative">
        {/* WhatsApp strip */}
        <div className="border-b border-white/10">
          <div className="container-x flex flex-col items-start justify-between gap-5 py-8 md:flex-row md:items-center">
            <div>
              <p className="font-display text-2xl font-semibold text-white">Questions before you book?</p>
              <p className="mt-1 text-sm text-white/70">Message a consultant — we usually reply within working hours.</p>
            </div>
            <Button href={whatsappLink()} className="!bg-[#25D366] !text-navy hover:!bg-[#3be07f] !shadow-none">
              <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
            </Button>
          </div>
        </div>

        <div className="container-x grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.1fr_1.3fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">{company.description}</p>
            <ul className="mt-6 flex gap-3" aria-label="Social media">
              {company.social.map((s) => {
                const Icon = socialIconMap[s.name];
                return (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/80 transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-navy"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label="Quick links">
            <h3 className="font-display text-lg font-semibold text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-block transition-all hover:translate-x-1 hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Our services">
            <h3 className="font-display text-lg font-semibold text-white">Our Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.title}>
                  <Link to={s.to} className="inline-block transition-all hover:translate-x-1 hover:text-gold">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-lg font-semibold text-white">Contact</h3>
            <address className="mt-5 space-y-4 text-sm not-italic">
              <p className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
                <span>
                  {company.address.map((line) => (
                    <span key={line} className="block">
                      <Val>{line}</Val>
                    </span>
                  ))}
                </span>
              </p>
              <p className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-gold" aria-hidden />
                <a href={`tel:${company.phoneRaw}`} className="hover:text-gold">
                  {company.phone}
                </a>
              </p>
              <p className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-gold" aria-hidden />
                <a href={`mailto:${company.email}`} className="break-all hover:text-gold">
                  {company.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="container-x flex flex-col gap-2 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {company.name} {company.suffix}. All rights reserved.
            </p>
            <p>
              <Val>{company.licence}</Val>
            </p>
          </div>
          <div className="container-x pb-6 text-[0.7rem] leading-relaxed text-white/45">
            Demonstration website: prices, hotels, availability, testimonials and company details are sample or editable
            placeholders until real information is provided by the agency.
          </div>
        </div>
      </div>
    </footer>
  );
}
