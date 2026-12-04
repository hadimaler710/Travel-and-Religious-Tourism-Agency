/**
 * Lightweight inquiry "backend" for the initial version.
 * Inquiries are stored in the browser (localStorage) and a reference number is generated.
 * To go live, replace `submitInquiry` with a real API call (email service, CRM, Formspree, etc.).
 */
export type Inquiry = {
  reference: string;
  type: "booking" | "contact";
  createdAt: string;
  data: Record<string, string | number>;
};

const KEY = "safar-noor-inquiries";

export const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const phoneRe = /^\+?[0-9\s().-]{7,20}$/;

export const makeReference = (prefix = "SN") =>
  `${prefix}-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.random().toString(36).toUpperCase().slice(2, 5)}`;

export async function submitInquiry(type: Inquiry["type"], data: Inquiry["data"]): Promise<Inquiry> {
  // Simulated network latency so loading states are visible.
  await new Promise((r) => setTimeout(r, 1100));
  const inquiry: Inquiry = {
    reference: makeReference(type === "booking" ? "SN" : "MSG"),
    type,
    createdAt: new Date().toISOString(),
    data,
  };
  try {
    const existing = JSON.parse(localStorage.getItem(KEY) ?? "[]") as Inquiry[];
    localStorage.setItem(KEY, JSON.stringify([inquiry, ...existing].slice(0, 50)));
  } catch {
    // Storage can be unavailable (private mode / quota). The inquiry is still acknowledged,
    // and the user is offered WhatsApp as a reliable fallback on the confirmation screen.
    console.warn("Could not persist inquiry locally.");
  }
  return inquiry;
}
