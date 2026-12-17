import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactCta } from "@/components/ContactCta";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: "/services",
    title: dict.meta.servicesTitle,
    description: dict.meta.servicesDescription,
  });
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <section className="container-page pt-12 pb-20 lg:pt-20 lg:pb-28">
        <SectionHeading as="h1" eyebrow={dict.services.eyebrow} title={dict.services.title}>
          <p>{dict.services.intro}</p>
        </SectionHeading>

        <ol className="mt-16 border-t border-ink/15 lg:mt-20">
          {services.map((s, i) => (
            <li key={s.id} id={s.id} className="grid gap-6 border-b border-ink/15 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14" data-reveal>
              <span className="font-light text-2xl text-sage-dark lg:col-span-1" aria-hidden>
                0{i + 1}
              </span>
              <div className="lg:col-span-5">
                <h2 className="text-3xl sm:text-4xl">{s.title[lang]}</h2>
                <p className="mt-4 leading-relaxed text-muted">{s.short[lang]}</p>
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <h3 className="font-sans text-xs font-medium tracking-[0.18em] text-muted uppercase">{dict.services.includes}</h3>
                <ul className="mt-4 space-y-3">
                  {s.includes.map((item) => (
                    <li key={item.en} className="flex gap-3">
                      <span className="mt-2.5 h-px w-4 shrink-0 bg-sage-dark" aria-hidden />
                      {item[lang]}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <ContactCta locale={lang} dict={dict} />
    </>
  );
}
