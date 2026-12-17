import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { whatsappUrl } from "@/data/site";
import { WhatsAppIcon } from "./Icons";

export function ContactCta({ locale, dict, title }: { locale: Locale; dict: Dictionary; title?: string }) {
  return (
    <section className="container-page">
      <div className="bg-sand px-6 py-16 text-center sm:px-12 lg:py-24" data-reveal>
        <h2 className="mx-auto max-w-2xl text-4xl leading-[1.05] sm:text-5xl">{title ?? dict.home.ctaTitle}</h2>
        <p className="mx-auto mt-5 max-w-lg leading-relaxed text-muted">{dict.home.ctaText}</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={`/${locale}/contact`} className="btn-primary">
            {dict.common.bookConsultation}
          </Link>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <WhatsAppIcon className="size-5" />
            {dict.common.whatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
