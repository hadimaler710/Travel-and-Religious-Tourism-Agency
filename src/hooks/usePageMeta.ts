import { useEffect } from "react";
import { company } from "@/data/site";

/** Sets document title + meta description for SEO on each page. */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${company.name}` : `${company.name} — Premium Travel, Hajj & Umrah Agency`;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", "description");
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", description);
    }
  }, [title, description]);
}
