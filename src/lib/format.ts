import { company } from "@/data/site";

export const formatPrice = (value: number, currency = company.currency) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);

export const whatsappLink = (message = "Assalamu alaikum, I would like to enquire about your travel packages.") =>
  `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const isPlaceholder = (value?: string) => !!value && value.trim().startsWith("[");

export const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
