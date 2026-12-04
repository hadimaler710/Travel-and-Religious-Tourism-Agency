import { Star } from "lucide-react";
import { cn } from "@/utils/cn";

export function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-0.5", className)} role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn("h-4 w-4", i < rating ? "fill-gold text-gold" : "fill-transparent text-gold/40")}
          aria-hidden
        />
      ))}
    </div>
  );
}
