import { isPlaceholder } from "@/lib/format";

/**
 * Renders a value; anything wrapped in [square brackets] is shown as an
 * "editable placeholder" chip so it is clearly not real company data.
 */
export function Val({ children }: { children: string }) {
  if (isPlaceholder(children)) {
    return (
      <span className="placeholder-chip" title="Editable placeholder — replace with real company information">
        {children}
      </span>
    );
  }
  return <>{children}</>;
}
