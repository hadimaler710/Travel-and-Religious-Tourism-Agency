import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type Props = {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: (aria: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
  className?: string;
};

/** Accessible form field wrapper — label, control, hint and inline error. */
export function Field({ id, label, required, error, hint, children, className }: Props) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
        {label} {required && <span className="text-[#b3392b]" aria-hidden>*</span>}
        {required && <span className="sr-only">(required)</span>}
      </label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": describedBy })}
      {error ? (
        <p id={`${id}-error`} role="alert" className={cn("mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#b3392b]")}>
          <CircleAlert className="h-4 w-4 shrink-0" aria-hidden /> {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
