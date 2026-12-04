import { formatPrice } from "@/lib/format";
import type { TravelPackage } from "@/data/packages";
import { cn } from "@/utils/cn";

/** Shows a package price — real number, "price on request", or an editable placeholder. */
export function PriceTag({
  pkg,
  tone = "light",
  size = "md",
}: {
  pkg: Pick<TravelPackage, "price" | "placeholder">;
  tone?: "light" | "dark";
  size?: "md" | "lg";
}) {
  const dark = tone === "dark";
  if (pkg.price != null) {
    return (
      <div>
        <p className={cn("text-[0.7rem] font-bold uppercase tracking-widest", dark ? "text-white/60" : "text-muted")}>
          From · per person
        </p>
        <p
          className={cn(
            "font-display font-semibold leading-tight",
            size === "lg" ? "text-4xl" : "text-2xl",
            dark ? "text-gold" : "text-navy",
          )}
        >
          {formatPrice(pkg.price)}
        </p>
        <p className={cn("text-[0.7rem]", dark ? "text-white/55" : "text-muted")}>Sample price — editable</p>
      </div>
    );
  }
  return (
    <div>
      <p className={cn("text-[0.7rem] font-bold uppercase tracking-widest", dark ? "text-white/60" : "text-muted")}>
        Package price
      </p>
      {pkg.placeholder ? (
        <p className={cn("mt-1", dark && "on-dark")}>
          <span className="placeholder-chip">[Price to be confirmed]</span>
        </p>
      ) : (
        <p className={cn("font-display text-xl font-semibold", dark ? "text-gold" : "text-navy")}>Price on request</p>
      )}
    </div>
  );
}
