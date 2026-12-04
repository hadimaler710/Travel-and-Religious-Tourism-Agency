import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { company, navItems, type NavItem } from "@/data/site";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { whatsappLink } from "@/lib/format";
import { cn } from "@/utils/cn";

function isActive(item: NavItem, pathname: string) {
  return item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
}

function DesktopItem({ item, solid }: { item: NavItem; solid: boolean }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const active = isActive(item, pathname);

  useEffect(() => setOpen(false), [pathname]);

  const linkClass = cn(
    "relative flex items-center gap-1 px-3 py-2 text-[0.92rem] font-semibold transition-colors",
    solid ? "text-navy hover:text-royal" : "text-white/90 hover:text-white",
  );

  const indicator = active && (
    <motion.span
      layoutId="nav-indicator"
      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold"
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
    />
  );

  if (!item.children) {
    return (
      <NavLink to={item.to} end={item.to === "/"} className={linkClass}>
        {item.label}
        {indicator}
      </NavLink>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <Link
        to={item.to}
        className={linkClass}
        aria-haspopup="true"
        aria-expanded={open}
        onFocus={() => setOpen(true)}
      >
        {item.label}
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", open && "rotate-180")} aria-hidden />
        {indicator}
      </Link>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3"
          >
            <ul className="overflow-hidden rounded-2xl border border-navy/5 bg-white p-2 shadow-lift">
              {item.children.map((c) => (
                <li key={c.to}>
                  <Link
                    to={c.to}
                    className="group flex flex-col rounded-xl px-4 py-2.5 transition-colors hover:bg-ivory"
                  >
                    <span className="text-sm font-semibold text-navy group-hover:text-royal">{c.label}</span>
                    {c.hint && <span className="text-xs text-ink-soft">{c.hint}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileItem({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const active = isActive(item, pathname);

  if (!item.children) {
    return (
      <Link
        to={item.to}
        onClick={onNavigate}
        className={cn(
          "flex min-h-12 items-center border-b border-navy/10 py-3 font-display text-xl font-semibold",
          active ? "text-royal" : "text-navy",
        )}
      >
        {item.label}
        {active && <span className="ml-3 h-1.5 w-1.5 rounded-full bg-gold" />}
      </Link>
    );
  }
  return (
    <div className="border-b border-navy/10">
      <div className="flex items-center justify-between">
        <Link
          to={item.to}
          onClick={onNavigate}
          className={cn("flex min-h-12 flex-1 items-center py-3 font-display text-xl font-semibold", active ? "text-royal" : "text-navy")}
        >
          {item.label}
          {active && <span className="ml-3 h-1.5 w-1.5 rounded-full bg-gold" />}
        </Link>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={`Toggle ${item.label} submenu`}
          className="grid h-12 w-12 place-items-center text-navy"
        >
          <ChevronDown className={cn("h-5 w-5 transition-transform", open && "rotate-180")} />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="overflow-hidden"
          >
            {item.children.map((c) => (
              <li key={c.to}>
                <Link
                  to={c.to}
                  onClick={onNavigate}
                  className="flex min-h-11 flex-col justify-center py-1.5 pl-3 text-ink-soft"
                >
                  <span className="text-base font-semibold text-navy/90">{c.label}</span>
                </Link>
              </li>
            ))}
            <li className="pb-3" />
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    const closeOnDesktop = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) setMobileOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const solid = scrolled || mobileOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid ? "bg-white/90 shadow-[0_8px_30px_-18px_rgba(16,36,58,0.35)] backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-2 sm:gap-4 lg:h-20">
        <Logo light={!solid} />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <DesktopItem key={item.to} item={item} solid={solid} />
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${company.phoneRaw}`}
            className={cn(
              "hidden items-center gap-2 text-sm font-semibold transition-colors xl:flex",
              solid ? "text-navy hover:text-royal" : "text-white/90 hover:text-white",
            )}
          >
            <Phone className="h-4 w-4" aria-hidden />
            {company.phone}
          </a>
          <Button to="/book" size="sm" arrow>
            Plan Your Journey
          </Button>
        </div>

        <button
          type="button"
          className={cn(
            "grid h-11 w-11 place-items-center rounded-full border transition-colors lg:hidden",
            solid ? "border-navy/15 text-navy" : "border-white/40 text-white",
          )}
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain bg-ivory shadow-xl lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x py-4">
              {navItems.map((item) => (
                <MobileItem key={item.to} item={item} onNavigate={() => setMobileOpen(false)} />
              ))}
              <div className="mt-8 grid gap-3 pb-24">
                <Button to="/book" size="lg" arrow>
                  Plan Your Journey
                </Button>
                <Button href={whatsappLink()} variant="navy" size="lg">
                  <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                </Button>
                <a href={`tel:${company.phoneRaw}`} className="mt-2 text-center text-sm font-semibold text-ink-soft">
                  Or call {company.phone}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
