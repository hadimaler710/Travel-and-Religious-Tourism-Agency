import { useMemo, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, Send } from "lucide-react";
import { Field } from "./Field";
import { Button } from "@/components/ui/Button";
import { company } from "@/data/site";
import { emailRe, phoneRe, submitInquiry, type Inquiry } from "@/lib/inquiries";
import { whatsappLink } from "@/lib/format";

export const contactTopics = [
  "General question",
  "Hajj packages",
  "Umrah packages",
  "Visa assistance",
  "Flight reservations",
  "Hotel reservations",
  "Customized travel planning",
  "Group or family travel",
];

type V = { name: string; email: string; phone: string; topic: string; message: string };

function validate(v: V) {
  const e: Partial<Record<keyof V, string>> = {};
  if (v.name.trim().length < 3) e.name = "Please enter your full name.";
  if (!emailRe.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (v.phone.trim() && !phoneRe.test(v.phone.trim())) e.phone = "Enter a valid phone number or leave blank.";
  if (!v.topic) e.topic = "Please choose a topic.";
  if (v.message.trim().length < 10) e.message = "Please write a message of at least 10 characters.";
  return e;
}

export function ContactForm({ defaultTopic = "" }: { defaultTopic?: string }) {
  const ref = useRef<HTMLFormElement>(null);
  const [v, setV] = useState<V>({
    name: "",
    email: "",
    phone: "",
    topic: contactTopics.includes(defaultTopic) ? defaultTopic : "",
    message: "",
  });
  const [touched, setTouched] = useState<Partial<Record<keyof V, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [result, setResult] = useState<Inquiry | null>(null);

  const errors = useMemo(() => validate(v), [v]);
  const show = (k: keyof V) => (submitted || touched[k] ? errors[k] : undefined);
  const set = (k: keyof V, val: string) => setV((p) => ({ ...p, [k]: val }));
  const blur = (k: keyof V) => () => setTouched((t) => ({ ...t, [k]: true }));

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    setSubmitted(true);
    const keys = Object.keys(errors);
    if (keys.length) {
      ref.current?.querySelector<HTMLElement>(`[name="${keys[0]}"]`)?.focus();
      return;
    }
    setStatus("submitting");
    try {
      setResult(await submitInquiry("contact", { ...v }));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success" && result) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        role="status"
        aria-live="polite"
        className="rounded-3xl bg-white p-8 text-center shadow-soft sm:p-10"
      >
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold/15 text-gold-dark">
          <CircleCheck className="h-9 w-9" aria-hidden />
        </div>
        <h3 className="mt-5 text-2xl font-semibold text-navy">Message sent</h3>
        <p className="mx-auto mt-2 max-w-sm text-ink-soft">
          Thank you, {v.name.split(" ")[0]}. We’ll reply to {v.email} soon. Your reference is{" "}
          <strong className="text-navy">{result.reference}</strong>.
        </p>
        <Button
          className="mt-6"
          variant="outline"
          onClick={() => {
            setV({ name: "", email: "", phone: "", topic: "", message: "" });
            setTouched({});
            setSubmitted(false);
            setStatus("idle");
          }}
        >
          Send another message
        </Button>
      </motion.div>
    );
  }

  return (
    <form ref={ref} onSubmit={onSubmit} noValidate className="rounded-3xl bg-white p-5 shadow-soft sm:p-8" aria-label="Contact form">
      <h3 className="text-2xl font-semibold text-navy">Send us a message</h3>
      <p className="mt-1 text-sm text-ink-soft">We usually respond within one business day.</p>

      <AnimatePresence>
        {status === "error" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="mt-5 overflow-hidden rounded-xl border border-[#e7b4ad] bg-[#fdf1ef] p-4 text-sm text-[#8d2b20]"
          >
            <p className="flex items-center gap-2 font-semibold">
              <CircleAlert className="h-4 w-4" aria-hidden /> Something went wrong sending your message.
            </p>
            <p className="mt-1">
              Please try again or contact us on{" "}
              <a className="font-bold underline" href={whatsappLink()}>
                WhatsApp
              </a>{" "}
              / <a className="font-bold underline" href={`mailto:${company.email}`}>{company.email}</a>.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id="c-name" label="Full name" required error={show("name")}>
          {(a) => (
            <input {...a} name="name" autoComplete="name" className="field" value={v.name} onChange={(e) => set("name", e.target.value)} onBlur={blur("name")} />
          )}
        </Field>
        <Field id="c-email" label="Email" required error={show("email")}>
          {(a) => (
            <input {...a} name="email" type="email" autoComplete="email" className="field" value={v.email} onChange={(e) => set("email", e.target.value)} onBlur={blur("email")} />
          )}
        </Field>
        <Field id="c-phone" label="Phone (optional)" error={show("phone")}>
          {(a) => (
            <input {...a} name="phone" type="tel" autoComplete="tel" className="field" value={v.phone} onChange={(e) => set("phone", e.target.value)} onBlur={blur("phone")} />
          )}
        </Field>
        <Field id="c-topic" label="Topic" required error={show("topic")}>
          {(a) => (
            <select {...a} name="topic" className="field" value={v.topic} onChange={(e) => set("topic", e.target.value)} onBlur={blur("topic")}>
              <option value="">Select a topic…</option>
              {contactTopics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          )}
        </Field>
        <Field id="c-message" label="Message" required error={show("message")} className="sm:col-span-2">
          {(a) => (
            <textarea {...a} name="message" rows={5} className="field resize-y" placeholder="How can we help you?" value={v.message} onChange={(e) => set("message", e.target.value)} onBlur={blur("message")} />
          )}
        </Field>
      </div>

      <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto" loading={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Send Message"}
        {status !== "submitting" && <Send className="h-4 w-4" aria-hidden />}
      </Button>
    </form>
  );
}
