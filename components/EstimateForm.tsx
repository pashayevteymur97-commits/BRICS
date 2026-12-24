"use client";

import { useState } from "react";
import { site } from "@/data/site";

type Labels = {
  type: string;
  types: string[];
  area: string;
  service: string;
  services: string[];
  name: string;
  send: string;
  note: string;
  message: string;
  required: string;
};

/**
 * Quick cost-estimate request. It needs no mail service: it builds a ready
 * message and opens WhatsApp with it, so requests arrive on the studio's number.
 */
export function EstimateForm({ labels }: { labels: Labels }) {
  const [type, setType] = useState("");
  const [area, setArea] = useState("");
  const [service, setService] = useState(labels.services[0]);
  const [name, setName] = useState("");
  const [error, setError] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const m2 = Number(area);
    if (!type || !(m2 > 0 && m2 < 100000)) {
      setError(true);
      return;
    }
    setError(false);
    const text = [
      labels.message,
      `${labels.type}: ${type}`,
      `${labels.area}: ${m2}`,
      `${labels.service}: ${service}`,
      name.trim() ? `${labels.name}: ${name.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  const field = "mt-2 w-full border-b border-ink/25 bg-transparent py-3 text-base text-ink outline-none transition-colors focus:border-ink";
  const label = "text-xs tracking-[0.18em] text-muted uppercase";

  return (
    <form onSubmit={submit} noValidate className="space-y-8">
      <fieldset>
        <legend className={label}>{labels.type}</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {labels.types.map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} className="peer sr-only" />
              <span className="inline-flex min-h-11 items-center rounded-full border border-ink/25 px-5 text-sm transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 hover:border-ink">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className={label}>{labels.area}</span>
          <input type="number" inputMode="numeric" min={1} value={area} onChange={(e) => setArea(e.target.value)} className={field} />
        </label>
        <label className="block">
          <span className={label}>{labels.service}</span>
          <select value={service} onChange={(e) => setService(e.target.value)} className={`${field} [&>option]:bg-paper`}>
            {labels.services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className={label}>{labels.name}</span>
        <input type="text" autoComplete="name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} className={field} />
      </label>

      {error ? (
        <p role="alert" className="text-sm text-[#e8a090]">
          {labels.required}
        </p>
      ) : null}

      <div>
        <button type="submit" className="btn-primary w-full sm:w-auto">
          {labels.send}
        </button>
        <p className="mt-3 text-xs text-muted">{labels.note}</p>
      </div>
    </form>
  );
}
