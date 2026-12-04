import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IMG } from "@/lib/images";
import { SearchPanel } from "./SearchPanel";
import { cn } from "@/utils/cn";

const slides = [
  { src: IMG.haramAerial, label: "Makkah", alt: "Aerial view of Masjid al-Haram and the Kaaba in Makkah" },
  { src: IMG.istanbul, label: "Istanbul", alt: "Istanbul skyline with historic mosques at sunset" },
  { src: IMG.maldives, label: "Maldives", alt: "Overwater bungalows on a turquoise lagoon in the Maldives" },
  { src: IMG.swissLake, label: "Switzerland", alt: "Turquoise lake surrounded by the Swiss Alps" },
];

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-900 text-white" aria-label="Welcome">
      {/* Background slideshow */}
      <div className="absolute inset-0 -z-20" aria-hidden>
        <AnimatePresence initial={false}>
          <motion.img
            key={active}
            src={slides[active].src.replace(/w=\d+/, "w=1800")}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ animation: "kenburns 9s ease-out forwards" }}
            fetchPriority={active === 0 ? "high" : "auto"}
            decoding="async"
          />
        </AnimatePresence>
      </div>
      {/* Readability overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-900/80 via-navy/55 to-navy-900/90" aria-hidden />
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(16,36,58,0.55)_0%,transparent_70%)]"
        aria-hidden
      />
      <div className="bg-islamic-gold absolute inset-0 -z-10 opacity-[0.05]" aria-hidden />

      <div className="container-x flex flex-1 flex-col items-center justify-center pb-10 pt-32 text-center sm:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur-md sm:text-sm"
        >
          <ShieldCheck className="h-4 w-4 text-gold" aria-hidden />
          Premium Travel · Hajj · Umrah · Holidays
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-4xl text-[clamp(2.15rem,10.5vw,3.5rem)] font-semibold leading-[1.08] sm:text-6xl lg:text-7xl"
        >
          Your Journey,
          <br className="hidden sm:block" /> Our{" "}
          <span className="relative inline-block text-gold">
            Responsibility.
            <motion.svg
              viewBox="0 0 300 12"
              preserveAspectRatio="none"
              className="absolute -bottom-1 left-0 h-2.5 w-full text-gold/80"
              aria-hidden
            >
              <motion.path
                d="M2 8 C 70 2, 150 2, 298 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.9, duration: 1, ease: "easeOut" }}
              />
            </motion.svg>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg lg:text-xl"
        >
          Discover the world, experience unforgettable journeys, and travel with confidence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
        >
          <Button to="/packages" size="lg" arrow className="w-full sm:w-auto">
            Explore Travel Packages
          </Button>
          <Button to="/hajj-umrah" variant="glass" size="lg" className="w-full sm:w-auto">
            Discover Hajj &amp; Umrah
          </Button>
        </motion.div>
      </div>

      <div className="container-x relative pb-8 sm:pb-10">
        <div className="mb-4 flex items-center justify-between gap-4 text-xs text-white/80">
          <p className="hidden items-center gap-2 sm:flex">
            <span className="h-px w-8 bg-gold" aria-hidden /> Now showing:{" "}
            <span className="font-semibold text-white">{slides[active].label}</span>
          </p>
          <div className="flex items-center gap-2 sm:ml-auto" role="group" aria-label="Choose background image">
            {slides.map((s, i) => (
              <button
                key={s.label}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show ${s.label}`}
                aria-pressed={i === active}
                className="group grid h-11 min-w-11 place-items-center px-1"
              >
                <span
                  className={cn(
                    "block h-1.5 rounded-full transition-all duration-500",
                    i === active ? "w-9 bg-gold" : "w-4 bg-white/50 group-hover:bg-white",
                  )}
                />
              </button>
            ))}
          </div>
        </div>
        <SearchPanel />
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="mx-auto mt-5 hidden w-fit items-center gap-1 text-xs font-semibold uppercase tracking-widest text-white/60 transition-colors hover:text-gold lg:flex"
        >
          Scroll <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden />
        </a>
      </div>
    </section>
  );
}
