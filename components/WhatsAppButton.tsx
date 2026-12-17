import { whatsappUrl } from "@/data/site";
import { WhatsAppIcon } from "./Icons";

export function WhatsAppButton({ label }: { label: string }) {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-30 inline-flex size-14 items-center justify-center rounded-full bg-[#1f7a4d] text-white shadow-lg shadow-ink/20 transition-transform duration-300 hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
      <span className="sr-only">{label}</span>
    </a>
  );
}
