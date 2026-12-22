"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, ChevronDown, Loader2, Send } from "lucide-react";
import { EASE } from "@/lib/motion";
import { site } from "@/lib/site";
import { services } from "@/data/services";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const selectOptions = [...services.map((service) => service.title), "Other / Not sure yet"];

type FormValues = {
  name: string;
  email: string;
  service: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

type Status = "idle" | "loading" | "success" | "error";

const emptyValues: FormValues = { name: "", email: "", service: "", message: "" };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!EMAIL_PATTERN.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!values.service) errors.service = "Please choose a service.";
  if (values.message.trim().length < 20)
    errors.message = "Please describe your project (20 characters minimum).";
  return errors;
}

const fieldBase =
  "w-full border bg-deep/25 px-4 py-3.5 text-[14px] text-cold outline-none transition-colors duration-300 placeholder:text-light/30 focus:border-cyan/70 focus:bg-deep/40";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 flex items-center gap-2 text-[12px] text-[#FF9C8A]">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      {message}
    </p>
  );
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  // Prefill the service when arriving from a service page or a case study.
  useEffect(() => {
    const requested = searchParams.get("service");
    if (!requested) return;
    const match = selectOptions.find(
      (option) => option.toLowerCase() === requested.toLowerCase()
    );
    if (match) {
      setValues((current) => ({ ...current, service: match }));
    }
  }, [searchParams]);

  const update = (field: keyof FormValues) => (value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (status === "error" || status === "success") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setFeedback("Please check the highlighted fields before sending.");
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        message?: string;
        fieldErrors?: FormErrors;
      };

      if (response.ok && data.ok) {
        setStatus("success");
        setFeedback(
          data.message ?? "Thank you — your message has been sent. We will reply shortly."
        );
        setValues(emptyValues);
        return;
      }

      if (data.fieldErrors) setErrors(data.fieldErrors);
      setStatus("error");
      setFeedback(
        data.error ??
          "Something went wrong while sending your message. Please email us directly."
      );
    } catch {
      setStatus("error");
      setFeedback(
        `Network error. Please check your connection or email us at ${site.email}.`
      );
    }
  };

  const isLoading = status === "loading";

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="border border-light/12 bg-[linear-gradient(150deg,rgba(16,43,69,0.55),rgba(7,20,38,0.85))] p-6 sm:p-9"
    >
      <AnimatePresence initial={false}>
        {status === "success" || status === "error" ? (
          <motion.div
            key={status}
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: "auto", marginBottom: 28 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden"
          >
            <div
              role="status"
              aria-live="polite"
              className={`flex items-start gap-3 border p-4 ${
                status === "success"
                  ? "border-[#5FE0FF]/40 bg-[#5FE0FF]/10 text-cold"
                  : "border-[#FF9C8A]/35 bg-[#FF9C8A]/10 text-cold"
              }`}
            >
              {status === "success" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5FE0FF]" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9C8A]" />
              )}
              <div className="text-[13.5px] leading-relaxed">
                <p>{feedback}</p>
                {status === "error" ? (
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-2 inline-block border-b border-cyan/50 pb-0.5 text-[#5FE0FF]"
                  >
                    {site.email}
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2.5 block font-montserrat text-[10.5px] font-semibold uppercase tracking-[0.2em] text-light/60"
          >
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={values.name}
            onChange={(event) => update("name")(event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`${fieldBase} ${errors.name ? "border-[#FF9C8A]/60" : "border-light/15"}`}
          />
          <FieldError id="name-error" message={errors.name} />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2.5 block font-montserrat text-[10.5px] font-semibold uppercase tracking-[0.2em] text-light/60"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={(event) => update("email")(event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`${fieldBase} ${errors.email ? "border-[#FF9C8A]/60" : "border-light/15"}`}
          />
          <FieldError id="email-error" message={errors.email} />
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="service"
          className="mb-2.5 block font-montserrat text-[10.5px] font-semibold uppercase tracking-[0.2em] text-light/60"
        >
          Service Selection
        </label>
        <div className="relative">
          <select
            id="service"
            name="service"
            value={values.service}
            onChange={(event) => update("service")(event.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
            className={`${fieldBase} appearance-none pr-12 ${
              errors.service ? "border-[#FF9C8A]/60" : "border-light/15"
            } ${values.service ? "" : "text-light/40"}`}
          >
            <option value="">Choose a service…</option>
            {selectOptions.map((option) => (
              <option key={option} value={option} className="bg-night text-cold">
                {option}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5FE0FF]" />
        </div>
        <FieldError id="service-error" message={errors.service} />
      </div>

      <div className="mt-6">
        <label
          htmlFor="message"
          className="mb-2.5 block font-montserrat text-[10.5px] font-semibold uppercase tracking-[0.2em] text-light/60"
        >
          Project Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="Tell us about your project, your goals and your timeline…"
          value={values.message}
          onChange={(event) => update("message")(event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${fieldBase} resize-y ${errors.message ? "border-[#FF9C8A]/60" : "border-light/15"}`}
        />
        <FieldError id="message-error" message={errors.message} />
      </div>

      <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary group w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send Message
              <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </>
          )}
        </button>

        <p className="text-[12px] leading-relaxed text-light/45">
          Your details are only used to reply to your enquiry.
        </p>
      </div>
    </form>
  );
}
