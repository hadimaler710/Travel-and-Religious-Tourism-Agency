import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Val } from "@/components/ui/Val";
import { SmartImage } from "@/components/ui/SmartImage";
import { getDestination } from "@/data/destinations";
import type { TravelPackage } from "@/data/packages";
import { formatPrice } from "@/lib/format";

type Props = { open: boolean; items: TravelPackage[]; onClose: () => void; onRemove: (slug: string) => void };

export function CompareModal({ open, items, onClose, onRemove }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const rows: { label: string; render: (p: TravelPackage) => React.ReactNode }[] = [
    { label: "Category", render: (p) => p.category },
    { label: "Destination", render: (p) => getDestination(p.destinationSlug)?.name },
    { label: "Duration", render: (p) => `${p.duration} days` },
    {
      label: "Price",
      render: (p) =>
        p.price != null ? (
          <span className="font-display text-xl font-semibold text-navy">{formatPrice(p.price)}</span>
        ) : p.placeholder ? (
          <span className="placeholder-chip">[Price to be confirmed]</span>
        ) : (
          "Price on request"
        ),
    },
    { label: "Hotel", render: (p) => <Val>{p.hotel.name}</Val> },
    { label: "Flights", render: (p) => <Val>{p.flight}</Val> },
    { label: "Transport", render: (p) => <Val>{p.transport}</Val> },
    {
      label: "Included",
      render: (p) => (
        <ul className="list-disc space-y-1 pl-4">
          {p.included.slice(0, 5).map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Compare packages"
          className="fixed inset-0 z-[90] flex items-end justify-center bg-navy-900/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-lift sm:rounded-3xl"
          >
            <div className="flex items-center justify-between border-b border-navy/10 px-5 py-4 sm:px-7">
              <h2 className="text-2xl font-semibold text-navy">Compare packages</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close comparison"
                className="grid h-11 w-11 place-items-center rounded-full text-navy transition-colors hover:bg-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-auto">
              <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
                <thead>
                  <tr>
                    <th scope="col" className="sticky left-0 w-28 bg-ivory p-4 align-bottom text-xs font-bold uppercase tracking-widest text-muted sm:w-36">
                      Package
                    </th>
                    {items.map((p) => (
                      <th key={p.slug} scope="col" className="min-w-[13rem] p-4 align-top">
                        <div className="relative overflow-hidden rounded-xl">
                          <SmartImage src={p.image} alt="" wrapperClassName="aspect-[16/9]" sizes="25vw" />
                        </div>
                        <p className="mt-3 font-display text-lg font-semibold leading-snug text-navy">{p.title}</p>
                        <button type="button" onClick={() => onRemove(p.slug)} className="mt-1 min-h-11 text-xs font-semibold text-[#b3392b] underline">
                          Remove
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.label} className="border-t border-navy/10 align-top">
                      <th scope="row" className="sticky left-0 bg-ivory p-4 text-xs font-bold uppercase tracking-widest text-muted">
                        {r.label}
                      </th>
                      {items.map((p) => (
                        <td key={p.slug} className="p-4 leading-relaxed text-ink-soft">
                          {r.render(p)}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr className="border-t border-navy/10">
                    <th scope="row" className="sticky left-0 bg-ivory p-4" />
                    {items.map((p) => (
                      <td key={p.slug} className="p-4">
                        <div className="flex flex-col gap-2">
                          <Button to={`/packages/${p.slug}`} variant="outline" size="sm">
                            View Details
                          </Button>
                          <Button to={`/book?package=${p.slug}`} size="sm">
                            Book Now
                          </Button>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
