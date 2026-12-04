import { useMemo, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, CircleAlert, CircleCheck, Mail, Minus, Phone, Plus, Send, User } from "lucide-react";
import { Field } from "./Field";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { packageCategories, packages } from "@/data/packages";
import { company } from "@/data/site";
import { emailRe, phoneRe, submitInquiry, type Inquiry } from "@/lib/inquiries";
import { todayISO, whatsappLink } from "@/lib/format";
import { cn } from "@/utils/cn";

type Values = {
  packageSlug: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  travelers: number;
  notes: string;
  consent: boolean;
};

type Errors = Partial<Record<keyof Values, string>>;

const CUSTOM = "custom";

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.packageSlug) e.packageSlug = "Please select a package or choose “Help me choose”.";
  if (v.name.trim().length < 3) e.name = "Please enter your full name (at least 3 characters).";
  if (!phoneRe.test(v.phone.trim())) e.phone = "Enter a valid phone number, e.g. +33 6 12 34 56 78.";
  if (!emailRe.test(v.email.trim())) e.email = "Enter a valid email address, e.g. name@example.com.";
  if (!v.date) e.date = "Please select your preferred departure date.";
  else if (v.date < todayISO()) e.date = "Departure date cannot be in the past.";
  if (!Number.isInteger(v.travelers) || v.travelers < 1 || v.travelers > 50)
    e.travelers = "Number of travelers must be between 1 and 50.";
  if (v.notes.length > 1000) e.notes = "Please keep additional requirements under 1,000 characters.";
  if (!v.consent) e.consent = "Please agree to be contacted so we can respond to your inquiry.";
  return e;
}

export function BookingForm({
  defaultPackage = "",
  defaultTravelers = 2,
  defaultDate = "",
  tone = "light",
  id = "booking-form",
}: {
  defaultPackage?: string;
  defaultTravelers?: number;
  defaultDate?: string;
  tone?: "light" | "dark";
  id?: string;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>({
    packageSlug: defaultPackage,
    name: "",
    phone: "",
    email: "",
    date: defaultDate,
    travelers: defaultTravelers,
    notes: "",
    consent: false,
  });
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [result, setResult] = useState<Inquiry | null>(null);

  const errors = useMemo(() => validate(values), [values]);
  const visibleErrors: Errors = Object.fromEntries(
    Object.entries(errors).filter(([k]) => submitted || touched[k as keyof Values]),
  );
  const errorCount = Object.keys(errors).length;

  const set = <K extends keyof Values>(k: K, v: Values[K]) => setValues((p) => ({ ...p, [k]: v }));
  const blur = (k: keyof Values) => () => setTouched((t) => ({ ...t, [k]: true }));

  const selected = packages.find((p) => p.slug === values.packageSlug);

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    setSubmitted(true);
    if (errorCount > 0) {
      const first = Object.keys(errors)[0];
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
      el?.focus();
      return;
    }
    setStatus("submitting");
    try {
      const inquiry = await submitInquiry("booking", {
        package: selected?.title ?? "General inquiry — help me choose",
        packageSlug: values.packageSlug,
        name: values.name.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        departureDate: values.date,
        travelers: values.travelers,
        notes: values.notes.trim(),
      });
      setResult(inquiry);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function reset() {
    setValues({ ...values, name: "", phone: "", email: "", notes: "", consent: false, date: "" });
    setTouched({});
    setSubmitted(false);
    setStatus("idle");
    setResult(null);
  }

  const dark = tone === "dark";

  /* ----------------------------- Confirmation ----------------------------- */
  if (status === "success" && result) {
    const msg = `Assalamu alaikum, I just submitted inquiry ${result.reference} for "${result.data.package}" (${result.data.travelers} traveler/s, departing ${result.data.departureDate}). My name is ${result.data.name}.`;
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className={cn("rounded-3xl p-6 text-center sm:p-10", dark ? "bg-white text-ink" : "bg-white")}
        role="status"
        aria-live="polite"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}
          className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gold/15 text-gold-dark"
        >
          <CircleCheck className="h-11 w-11" aria-hidden />
        </motion.div>
        <h3 className="mt-6 text-3xl font-semibold text-navy">Thank you, {String(result.data.name).split(" ")[0]}!</h3>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">
          Your inquiry has been received. One of our consultants will contact you shortly to confirm availability,
          pricing and the next steps.
        </p>

        <div className="mx-auto mt-7 max-w-md rounded-2xl border border-gold/40 bg-ivory p-5 text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">Reference number</p>
          <p className="mt-1 font-display text-2xl font-semibold tracking-wider text-navy">{result.reference}</p>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            <div className="col-span-2">
              <dt className="text-xs font-semibold text-muted">Package</dt>
              <dd className="font-semibold text-navy">{String(result.data.package)}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">Departure</dt>
              <dd className="font-semibold text-navy">{String(result.data.departureDate)}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">Travelers</dt>
              <dd className="font-semibold text-navy">{String(result.data.travelers)}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-xs font-semibold text-muted">We’ll reach you at</dt>
              <dd className="break-all font-semibold text-navy">
                {String(result.data.email)} · {String(result.data.phone)}
              </dd>
            </div>
          </dl>
        </div>

        <ol className="mx-auto mt-6 max-w-md space-y-2 text-left text-sm text-ink-soft">
          {["A consultant reviews your request", "You receive options and a written quotation", "Confirm and complete your booking"].map(
            (t, i) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy text-xs font-bold text-white">
                  {i + 1}
                </span>
                {t}
              </li>
            ),
          )}
        </ol>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={whatsappLink(msg)} className="!bg-[#25D366] !shadow-none hover:!bg-[#3be07f]">
            <WhatsAppIcon className="h-5 w-5" /> Continue on WhatsApp
          </Button>
          <Button to="/" variant="outline">
            Back to Home
          </Button>
          <Button variant="ghost" onClick={reset}>
            New inquiry
          </Button>
        </div>
      </motion.div>
    );
  }

  /* --------------------------------- Form --------------------------------- */
  return (
    <form
      ref={formRef}
      id={id}
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl bg-white p-5 shadow-soft sm:p-8"
      aria-label="Booking inquiry form"
    >
      <AnimatePresence>
        {status === "error" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="mb-5 overflow-hidden rounded-xl border border-[#e7b4ad] bg-[#fdf1ef] p-4 text-sm text-[#8d2b20]"
          >
            <p className="flex items-center gap-2 font-semibold">
              <CircleAlert className="h-4 w-4" aria-hidden /> We couldn’t send your inquiry.
            </p>
            <p className="mt-1">
              Please try again, or reach us directly on{" "}
              <a className="font-bold underline" href={whatsappLink()}>
                WhatsApp
              </a>{" "}
              or <a className="font-bold underline" href={`tel:${company.phoneRaw}`}>{company.phone}</a>.
            </p>
          </motion.div>
        )}
        {submitted && errorCount > 0 && status !== "submitting" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="mb-5 overflow-hidden rounded-xl border border-[#e7b4ad] bg-[#fdf1ef] p-4 text-sm font-semibold text-[#8d2b20]"
          >
            <p className="flex items-center gap-2">
              <CircleAlert className="h-4 w-4" aria-hidden /> Please review {errorCount} highlighted field
              {errorCount > 1 ? "s" : ""} below.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${id}-package`} label="Travel package" required error={visibleErrors.packageSlug} className="sm:col-span-2">
          {(aria) => (
            <select
              {...aria}
              name="packageSlug"
              className="field"
              value={values.packageSlug}
              onChange={(e) => set("packageSlug", e.target.value)}
              onBlur={blur("packageSlug")}
            >
              <option value="">Select a package…</option>
              <option value={CUSTOM}>Not sure yet — help me choose</option>
              {packageCategories.map((cat) => (
                <optgroup key={cat} label={cat}>
                  {packages
                    .filter((p) => p.category === cat)
                    .map((p) => (
                      <option key={p.slug} value={p.slug}>
                        {p.title}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          )}
        </Field>

        <Field id={`${id}-name`} label="Full name" required error={visibleErrors.name}>
          {(aria) => (
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
              <input
                {...aria}
                name="name"
                autoComplete="name"
                className="field pl-10"
                placeholder="As it appears on your passport"
                value={values.name}
                onChange={(e) => set("name", e.target.value)}
                onBlur={blur("name")}
              />
            </div>
          )}
        </Field>

        <Field id={`${id}-phone`} label="Phone number" required error={visibleErrors.phone}>
          {(aria) => (
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
              <input
                {...aria}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                className="field pl-10"
                placeholder="+33 6 12 34 56 78"
                value={values.phone}
                onChange={(e) => set("phone", e.target.value)}
                onBlur={blur("phone")}
              />
            </div>
          )}
        </Field>

        <Field id={`${id}-email`} label="Email address" required error={visibleErrors.email}>
          {(aria) => (
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
              <input
                {...aria}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                className="field pl-10"
                placeholder="name@example.com"
                value={values.email}
                onChange={(e) => set("email", e.target.value)}
                onBlur={blur("email")}
              />
            </div>
          )}
        </Field>

        <Field id={`${id}-date`} label="Preferred departure date" required error={visibleErrors.date}>
          {(aria) => (
            <div className="relative">
              <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
              <input
                {...aria}
                name="date"
                type="date"
                min={todayISO()}
                className="field pl-10"
                value={values.date}
                onChange={(e) => set("date", e.target.value)}
                onBlur={blur("date")}
              />
            </div>
          )}
        </Field>

        <Field id={`${id}-travelers`} label="Number of travelers" required error={visibleErrors.travelers}>
          {(aria) => (
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Decrease travelers"
                onClick={() => set("travelers", Math.max(1, values.travelers - 1))}
                className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#ddd6c6] bg-white text-navy transition-colors hover:border-gold hover:bg-ivory"
              >
                <Minus className="h-4 w-4" />
              </button>
              <input
                {...aria}
                name="travelers"
                type="number"
                min={1}
                max={50}
                inputMode="numeric"
                className="field text-center font-semibold"
                value={values.travelers}
                onChange={(e) => set("travelers", Number(e.target.value))}
                onBlur={blur("travelers")}
              />
              <button
                type="button"
                aria-label="Increase travelers"
                onClick={() => set("travelers", Math.min(50, values.travelers + 1))}
                className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#ddd6c6] bg-white text-navy transition-colors hover:border-gold hover:bg-ivory"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          )}
        </Field>

        <Field
          id={`${id}-notes`}
          label="Additional requirements"
          error={visibleErrors.notes}
          hint={`${values.notes.length}/1000 — hotel preferences, wheelchair assistance, dietary needs, etc.`}
          className="sm:col-span-2"
        >
          {(aria) => (
            <textarea
              {...aria}
              name="notes"
              rows={4}
              className="field resize-y"
              placeholder="Tell us anything that helps us tailor your journey…"
              value={values.notes}
              onChange={(e) => set("notes", e.target.value)}
              onBlur={blur("notes")}
            />
          )}
        </Field>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
            <input
              type="checkbox"
              name="consent"
              checked={values.consent}
              onChange={(e) => set("consent", e.target.checked)}
              onBlur={blur("consent")}
              aria-invalid={!!visibleErrors.consent}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[#1D4E89]"
            />
            <span>
              I agree to be contacted by {company.name} about this inquiry. No payment is required to submit.
            </span>
          </label>
          {visibleErrors.consent && (
            <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#b3392b]">
              <CircleAlert className="h-4 w-4" aria-hidden /> {visibleErrors.consent}
            </p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          Your details are only used to respond to your inquiry. See our{" "}
          <Link to="/contact" className="font-semibold text-royal underline">
            contact page
          </Link>{" "}
          for other ways to reach us.
        </p>
        <Button type="submit" size="lg" loading={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Submit Inquiry"}
          {status !== "submitting" && <Send className="h-4 w-4" aria-hidden />}
        </Button>
      </div>
    </form>
  );
}
