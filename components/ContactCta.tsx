import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { instagramUrl, site, whatsappUrl } from "@/data/site";
import { InstagramIcon, WhatsAppIcon } from "./Icons";

export function ContactCta({ dict, title }: { locale?: Locale; dict: Dictionary; title?: string }) {
  return (
    <section className="container-page">
      <div className="bg-bronze px-6 py-16 text-center text-black sm:px-12 lg:py-24" data-reveal>
        <h2 className="mx-auto max-w-2xl text-4xl leading-[1.12] sm:text-5xl">{title ?? dict.home.ctaTitle}</h2>
        <p className="mx-auto mt-5 max-w-lg leading-relaxed text-black/70">{dict.home.ctaText}</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="btn bg-black text-white hover:bg-black/80">
            <InstagramIcon className="size-4" />@{site.instagram}
          </a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn border border-black/40 text-black hover:bg-black hover:text-white">
            <WhatsAppIcon className="size-5" />
            {dict.common.whatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
