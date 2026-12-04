import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Resets scroll position when the route path changes (query-string changes keep position). */
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}
