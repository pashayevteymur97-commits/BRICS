import { BronzeB3D } from "./BronzeB3D";

/**
 * Contact page panel: the bronze "B" as a slowly turning 3D object in a quiet
 * frame, with the studio's five words underneath.
 */
export function ContactMark() {
  return (
    <div className="contact-mark relative flex aspect-[4/5] w-full flex-col items-center justify-center gap-6 border border-ink/10 bg-white/[0.02]">
      <BronzeB3D className="h-[68%] w-full" />
      <p className="contact-mark-words px-6 text-center text-[0.6rem] tracking-[0.35em] text-ink/50 uppercase sm:text-xs">
        Building · Residential · Interior · Concept · Style
      </p>
    </div>
  );
}
