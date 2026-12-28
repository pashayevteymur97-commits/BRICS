import Image from "next/image";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import { imageProps } from "@/lib/images";
import { team } from "@/data/team";
import { SectionHeading } from "@/components/SectionHeading";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata({ locale: lang, path: "/about", title: dict.meta.aboutTitle, description: dict.meta.aboutDescription });
}

// The "About" section is hidden for now: the page sends visitors to the home
// page. Set this to true to show it again (and restore its menu and sitemap lines).
const ABOUT_ENABLED = false as boolean;

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  if (!ABOUT_ENABLED) redirect(`/${lang}`);
  const dict = await getDictionary(lang);
  const t = dict.about;

  return (
    <>
      <section className="container-page pt-12 lg:pt-20">
        <SectionHeading as="h1" eyebrow={t.eyebrow} title={t.title}>
          <p>{t.intro}</p>
        </SectionHeading>
        <div className="mt-12 lg:mt-16">
          <Image
            {...imageProps("/images/about.jpg")}
            alt=""
            preload
            sizes="(min-width: 1440px) 1340px, 100vw"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>
      </section>

      <section className="container-page py-20 lg:py-28">
        <h2 className="text-4xl sm:text-5xl" data-reveal>
          {t.valuesTitle}
        </h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-3">
          {t.values.map((v) => (
            <li key={v.title} className="border-t border-ink/15 pt-6" data-reveal>
              <h3 className="text-2xl">{v.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Team: shown once data/team.ts lists real people. */}
      {team.length ? (
        <section className="bg-sand py-20 lg:py-28">
          <div className="container-page">
            <h2 className="text-4xl sm:text-5xl" data-reveal>
              {t.teamTitle}
            </h2>
            <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((m) => (
                <li key={m.name} data-reveal>
                  <Image
                    {...imageProps(m.photo)}
                    alt={m.name}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <h3 className="mt-5 text-2xl">{m.name}</h3>
                  <p className="mt-1 text-sm text-muted">{m.role[lang]}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

    </>
  );
}
