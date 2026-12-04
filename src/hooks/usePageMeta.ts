import { useEffect } from "react";
import { company } from "@/data/site";

function setMeta(selector: string, attribute: string, value: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement("meta");
    const [key, content] = selector.match(/\[(name|property)="([^"]+)"\]/)?.slice(1) ?? [];
    if (key && content) tag.setAttribute(key, content);
    document.head.appendChild(tag);
  }
  tag.setAttribute(attribute, value);
}

/** Keep the browser's metadata aligned with the active client-side route. */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    const pageTitle = title
      ? `${title} | ${company.name}`
      : `${company.name} | Travel, Hajj & Umrah Agency`;
    const pageDescription = description ?? company.description;

    document.title = pageTitle;
    setMeta('meta[name="description"]', "content", pageDescription);
    setMeta('meta[property="og:title"]', "content", pageTitle);
    setMeta('meta[property="og:description"]', "content", pageDescription);
    setMeta('meta[property="og:type"]', "content", "website");
    setMeta('meta[name="twitter:card"]', "content", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "content", pageTitle);
    setMeta('meta[name="twitter:description"]', "content", pageDescription);
    setMeta('meta[name="robots"]', "content", title.includes("not found") ? "noindex, nofollow" : "index, follow");
  }, [title, description]);
}
