import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, Compass, MapPin, Minus, Plus, Search, Users } from "lucide-react";
import { destinations } from "@/data/destinations";
import { packageCategories } from "@/data/packages";
import { Button } from "@/components/ui/Button";
import { todayISO } from "@/lib/format";

const labelCls = "mb-1 flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted";
const ctrlCls =
  "w-full rounded-xl border border-transparent bg-ivory px-3.5 min-h-12 text-[0.95rem] font-semibold text-navy transition-all hover:border-gold/60 focus:border-gold focus:bg-white focus:outline-none focus:ring-4 focus:ring-gold/20";

/** Hero search panel — hands the selection to the Packages page via query params. */
export function SearchPanel() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState(2);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (category) params.set("category", category);
    if (date) params.set("date", date);
    params.set("travelers", String(travelers));
    navigate(`/packages?${params.toString()}`);
  }

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      aria-label="Search travel packages"
      className="mx-auto max-w-6xl rounded-3xl bg-white p-4 text-left shadow-[0_30px_70px_-20px_rgba(0,0,0,0.55)] sm:p-5 lg:p-6"
    >
      <div className="mb-3 flex items-baseline justify-between gap-3 px-1">
        <h2 className="font-display text-lg font-semibold text-navy sm:text-xl">Plan Your Journey</h2>
        <p className="text-xs text-muted">Takes less than 30 seconds</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.1fr_1fr_1fr_auto] lg:items-end">
        <div>
          <label htmlFor="sp-dest" className={labelCls}>
            <MapPin className="h-3.5 w-3.5 text-gold-dark" aria-hidden /> Destination
          </label>
          <select id="sp-dest" className={ctrlCls} value={destination} onChange={(e) => setDestination(e.target.value)}>
            <option value="">Anywhere</option>
            {destinations.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}, {d.country}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sp-type" className={labelCls}>
            <Compass className="h-3.5 w-3.5 text-gold-dark" aria-hidden /> Travel type
          </label>
          <select id="sp-type" className={ctrlCls} value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All types</option>
            {packageCategories.map((c) => (
              <option key={c} value={c}>
                {c === "Luxury" ? "Luxury Escape" : c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sp-date" className={labelCls}>
            <CalendarDays className="h-3.5 w-3.5 text-gold-dark" aria-hidden /> Departure date
          </label>
          <input id="sp-date" type="date" min={todayISO()} className={ctrlCls} value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <label htmlFor="sp-travelers" className={labelCls}>
            <Users className="h-3.5 w-3.5 text-gold-dark" aria-hidden /> Travelers
          </label>
          <div className="flex min-h-12 items-center justify-between rounded-xl bg-ivory px-1.5">
            <button
              type="button"
              aria-label="Decrease travelers"
              onClick={() => setTravelers((t) => Math.max(1, t - 1))}
              className="grid h-10 w-10 place-items-center rounded-lg text-navy transition-colors hover:bg-white"
            >
              <Minus className="h-4 w-4" />
            </button>
            <output id="sp-travelers" aria-live="polite" className="text-[0.95rem] font-semibold text-navy">
              {travelers} {travelers === 1 ? "traveler" : "travelers"}
            </output>
            <button
              type="button"
              aria-label="Increase travelers"
              onClick={() => setTravelers((t) => Math.min(50, t + 1))}
              className="grid h-10 w-10 place-items-center rounded-lg text-navy transition-colors hover:bg-white"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
        <Button type="submit" size="lg" className="w-full sm:col-span-2 lg:col-span-1 lg:w-auto">
          <Search className="h-4 w-4" aria-hidden /> Find Packages
        </Button>
      </div>
    </form>
  );
}
