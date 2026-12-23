import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { services } from "@/data/services";
import { mailtoLink, site } from "@/data/site";
import { CONTACT_COLLECTION, getDb, isFirebaseConfigured } from "@/lib/firebase";
import { useI18n } from "@/i18n/LanguageProvider";

type Status = "idle" | "sending" | "success" | "error" | "fallback";

type Values = {
  name: string;
  email: string;
  business: string;
  service: string;
  budget: string;
  message: string;
};

const EMPTY: Values = {
  name: "",
  email: "",
  business: "",
  service: "",
  budget: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Delivery targets, in order of priority:
 * 1. Firebase / Firestore  — primary database (VITE_FIREBASE_*)
 * 2. Formspree             — optional fallback (VITE_FORMSPREE_FORM_ID)
 * 3. Web3Forms             — optional fallback (VITE_WEB3FORMS_ACCESS_KEY)
 * When none is configured the form never claims success: it shows a clearly
 * labelled email fallback instead.
 */
function getProvider():
  | { kind: "formspree"; id: string }
  | { kind: "web3forms"; key: string }
  | null {
  const formspree = import.meta.env.VITE_FORMSPREE_FORM_ID?.trim();
  if (formspree) return { kind: "formspree", id: formspree };
  const web3forms = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
  if (web3forms) return { kind: "web3forms", key: web3forms };
  return null;
}

export function ContactForm() {
  const { t, pick, locale } = useI18n();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const provider = getProvider();
  const canDeliver = isFirebaseConfigured || provider !== null;

  function update<K extends keyof Values>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof Values, string>> = {};
    if (values.name.trim().length < 2) next.name = t.contact.form.errors.name;
    if (!EMAIL_PATTERN.test(values.email.trim()))
      next.email = t.contact.form.errors.email;
    if (!values.service) next.service = t.contact.form.errors.service;
    if (values.message.trim().length < 20)
      next.message = t.contact.form.errors.message;
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    const payload = {
      name: values.name,
      email: values.email,
      business: values.business,
      service: values.service,
      budget: values.budget,
      message: values.message,
    };

    // 1) Firebase / Firestore — the contact database.
    if (isFirebaseConfigured) {
      setStatus("sending");
      try {
        const db = await getDb();
        if (!db) throw new Error("Firestore unavailable");
        const { addDoc, collection, serverTimestamp } = await import(
          "firebase/firestore"
        );
        await addDoc(collection(db, CONTACT_COLLECTION), {
          ...payload,
          locale,
          createdAt: serverTimestamp(),
        });
        setValues(EMPTY);
        setStatus("success");
      } catch {
        setStatus("error");
      }
      return;
    }

    // 2) Optional HTTP fallback providers.
    if (!provider) {
      setStatus("fallback");
      return;
    }

    setStatus("sending");
    try {
      const subject = `Nouvelle demande — ${values.service}`;

      const endpoint =
        provider.kind === "formspree"
          ? `https://formspree.io/f/${provider.id}`
          : "https://api.web3forms.com/submit";

      const body =
        provider.kind === "formspree"
          ? { ...payload, _subject: subject }
          : { ...payload, _subject: subject, access_key: provider.key };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) throw new Error(`Request failed: ${response.status}`);

      setValues(EMPTY);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const fieldClass =
    "w-full rounded-2xl border border-lightblue/18 bg-white/[0.03] px-4 py-3 font-body text-sm text-cool placeholder:text-lightblue/40 transition-colors focus:border-electric/60 focus:outline-none";

  const labelClass = "mb-2 block font-display text-xs font-semibold uppercase tracking-[0.14em] text-lightblue/70";

  return (
    <form onSubmit={handleSubmit} noValidate className="glass rounded-3xl p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            {t.contact.form.name}
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            className={fieldClass}
            placeholder={t.contact.form.namePh}
            value={values.name}
            aria-invalid={Boolean(errors.name)}
            onChange={(e) => update("name", e.target.value)}
          />
          {errors.name ? <FieldError message={errors.name} /> : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="email">
            {t.contact.form.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            placeholder={t.contact.form.emailPh}
            value={values.email}
            aria-invalid={Boolean(errors.email)}
            onChange={(e) => update("email", e.target.value)}
          />
          {errors.email ? <FieldError message={errors.email} /> : null}
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="business">
            {t.contact.form.business}
          </label>
          <input
            id="business"
            name="business"
            autoComplete="organization"
            className={fieldClass}
            placeholder={t.contact.form.businessPh}
            value={values.business}
            onChange={(e) => update("business", e.target.value)}
          />
        </div>

      

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="service">
            {t.contact.form.service}
          </label>
          <select
            id="service"
            name="service"
            className={`${fieldClass} appearance-none`}
            value={values.service}
            aria-invalid={Boolean(errors.service)}
            onChange={(e) => update("service", e.target.value)}
          >
            <option value="">{t.contact.form.servicePh}</option>
            {services.map((service) => (
              <option
                key={service.slug}
                value={pick(service.title)}
                className="bg-deep text-cool"
              >
                {pick(service.title)}
              </option>
            ))}
          </select>
          {errors.service ? <FieldError message={errors.service} /> : null}
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="message">
            {t.contact.form.message}
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className={`${fieldClass} resize-y`}
            placeholder={t.contact.form.messagePh}
            value={values.message}
            aria-invalid={Boolean(errors.message)}
            onChange={(e) => update("message", e.target.value)}
          />
          {errors.message ? <FieldError message={errors.message} /> : null}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="btn-primary w-full sm:w-auto"
          disabled={status === "sending"}
        >
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {t.contact.form.sending}
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              {t.contact.form.submit}
            </>
          )}
        </button>

        {!canDeliver ? (
          <p className="text-xs text-lightblue/55">{t.contact.form.fallbackTitle}</p>
        ) : null}
      </div>

      <div aria-live="polite" className="mt-5">
        <AnimatePresence mode="wait">
          {status === "success" ? (
            <Feedback key="success" tone="success" title={t.contact.form.successTitle} text={t.contact.form.successText} />
          ) : null}

          {status === "error" ? (
            <Feedback key="error" tone="error" title={t.contact.form.errorTitle} text={t.contact.form.errorText} />
          ) : null}

          {status === "fallback" ? (
            <Feedback
              key="fallback"
              tone="warning"
              title={t.contact.form.fallbackTitle}
              text={t.contact.form.fallbackText}
              email
            />
          ) : null}
        </AnimatePresence>
      </div>
    </form>
  );
}

function FieldError({ message }: { message: string }) {
  return (
    <p className="mt-2 flex items-center gap-1.5 text-xs text-[#FF9E9E]">
      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
      {message}
    </p>
  );
}

function Feedback({
  tone,
  title,
  text,
  email = false,
}: {
  tone: "success" | "error" | "warning";
  title: string;
  text: string;
  email?: boolean;
}) {
  const styles = {
    success: "border-electric/35 bg-electric/8 text-cool",
    error: "border-[#FF9E9E]/35 bg-[#FF9E9E]/8 text-cool",
    warning: "border-lightblue/25 bg-white/[0.04] text-cool",
  }[tone];

  const Icon = tone === "success" ? CheckCircle2 : AlertTriangle;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      role="status"
      className={`flex items-start gap-3 rounded-2xl border p-4 ${styles}`}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div>
        <p className="font-display text-sm font-semibold">{title}</p>
        <p className="mt-1 text-sm text-lightblue/75">
          {text}{" "}
          {email ? (
            <a
              href={mailtoLink()}
              className="inline-flex items-center gap-1 font-semibold text-electric underline-offset-4 hover:underline"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {site.email}
            </a>
          ) : null}
        </p>
      </div>
    </motion.div>
  );
}
