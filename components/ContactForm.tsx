"use client";

import { useRef, useState } from "react";
import { validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import type { Locale } from "@/i18n/config";

type FormLabels = {
  name: string;
  email: string;
  phone: string;
  service: string;
  servicePlaceholder: string;
  message: string;
  messagePlaceholder: string;
  consent: string;
  submit: string;
  sending: string;
  success: string;
  error: string;
  required: string;
  errors: Record<keyof ContactErrors, string>;
  honeypot: string;
};

type Props = {
  locale: Locale;
  labels: FormLabels;
  services: { id: string; label: string }[];
};

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm({ locale, labels, services }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const startedAt = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);

  const markStarted = () => {
    if (!startedAt.current) startedAt.current = Date.now();
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const input: ContactInput = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      service: String(data.get("service") ?? ""),
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "on",
    };

    const found = validateContact(input);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...input,
          locale,
          website: String(data.get("website") ?? ""), // honeypot
          elapsed: startedAt.current ? Date.now() - startedAt.current : 0,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      formRef.current?.reset();
      startedAt.current = 0;
    } catch {
      setStatus("error");
    }
  }

  const describedBy = (field: keyof ContactErrors) => (errors[field] ? `${field}-error` : undefined);
  const errorText = (field: keyof ContactErrors) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-2 text-sm text-[#9b2c1f]">
        {labels.errors[field]}
      </p>
    ) : null;

  if (status === "success") {
    return (
      <div role="status" className="border border-sage/40 bg-sand p-8">
        <p className="font-light text-3xl">✓</p>
        <p className="mt-3 text-lg leading-relaxed">{labels.success}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} onFocus={markStarted} noValidate className="space-y-8">
      {/* Honeypot: hidden from people, bots tend to fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">{labels.honeypot}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm text-muted">
            {labels.name} <span aria-hidden>*</span>
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={describedBy("name")} className="field" />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="email" className="text-sm text-muted">
            {labels.email} <span aria-hidden>*</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={describedBy("email")} className="field" />
          {errorText("email")}
        </div>
        <div>
          <label htmlFor="phone" className="text-sm text-muted">
            {labels.phone}
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" aria-invalid={!!errors.phone} aria-describedby={describedBy("phone")} className="field" />
          {errorText("phone")}
        </div>
        <div>
          <label htmlFor="service" className="text-sm text-muted">
            {labels.service}
          </label>
          <select id="service" name="service" defaultValue="" className="field">
            <option value="">{labels.servicePlaceholder}</option>
            {services.map((s) => (
              <option key={s.id} value={s.label}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-sm text-muted">
          {labels.message} <span aria-hidden>*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder={labels.messagePlaceholder}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
          className="field resize-y"
        />
        {errorText("message")}
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
          <input
            name="consent"
            type="checkbox"
            required
            aria-invalid={!!errors.consent}
            aria-describedby={describedBy("consent")}
            className="mt-0.5 size-5 shrink-0 accent-ink"
          />
          <span>{labels.consent}</span>
        </label>
        {errorText("consent")}
      </div>

      {status === "error" ? (
        <p role="alert" className="border border-[#9b2c1f]/40 bg-[#9b2c1f]/5 p-4 text-sm text-[#9b2c1f]">
          {labels.error}
        </p>
      ) : null}

      <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
        {status === "sending" ? labels.sending : labels.submit}
      </button>
    </form>
  );
}
