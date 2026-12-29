import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/data/site";
import {
  privacyContactTitle,
  privacyIntro,
  privacyLabel,
  privacySections,
  privacyUpdated,
} from "@/data/privacy";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({
    locale: lang,
    path: "/privacy",
    title: privacyLabel[lang],
    description: privacyIntro[lang],
  });
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <section className="container-page pt-12 pb-20 lg:pt-20 lg:pb-28">
      <div className="max-w-3xl" data-reveal>
        <p className="eyebrow">{privacyUpdated[lang]}</p>
        {/* Smaller than other page titles: "КОНФИДЕНЦИАЛЬНОСТИ" is one long word. */}
        <h1 className="mt-4 text-[1.7rem] leading-[1.15] hyphens-auto sm:text-4xl lg:text-5xl">{privacyLabel[lang]}</h1>
        <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{privacyIntro[lang]}</p>
      </div>

      <div className="mt-16 max-w-3xl border-t border-ink/15 lg:mt-20">
        {privacySections.map((s) => (
          <article key={s.title.en} className="border-b border-ink/15 py-10">
            <h2 className="text-2xl sm:text-3xl">{s.title[lang]}</h2>
            {s.text[lang].split("\n\n").map((p, i) => (
              <p key={i} className="mt-4 leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </article>
        ))}
        <article className="py-10">
          <h2 className="text-2xl sm:text-3xl">{privacyContactTitle[lang]}</h2>
          <ul className="mt-4 space-y-2 leading-relaxed text-muted">
            <li>{site.name}</li>
            <li>
              <a href={`tel:${site.phone}`} className="link-underline">
                {site.phoneDisplay}
              </a>
            </li>
            {site.email ? (
              <li>
                <a href={`mailto:${site.email}`} className="link-underline">
                  {site.email}
                </a>
              </li>
            ) : null}
          </ul>
        </article>
      </div>
    </section>
  );
}
