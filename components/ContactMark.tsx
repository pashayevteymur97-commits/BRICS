/**
 * Contact page panel: the bronze "B" draws itself in a quiet frame, with the
 * studio's five words underneath. Pure SVG and CSS, so nothing to load.
 */
export function ContactMark() {
  return (
    <div className="contact-mark relative flex aspect-[4/5] w-full flex-col items-center justify-center gap-10 border border-ink/10 bg-white/[0.02]">
      <svg viewBox="5 5 93 120" fill="none" stroke="currentColor" className="h-[46%] w-auto text-bronze" aria-hidden="true">
        <path pathLength={1} strokeWidth={2.2} className="contact-mark-line" d="M30 122 H8 V8 H62 A24 24 0 0 1 62 56 H8 M8 56 H62 A33 33 0 0 1 62 122 H56.62" />
        <path strokeWidth={0.9} className="contact-mark-door" d="M57.31 124.3 V92.16" />
        <path strokeWidth={0.6} strokeDasharray="2.146 2.341" className="contact-mark-door" d="M56.62 92.62 A27.08 27.08 0 0 0 29.54 119.7" />
      </svg>
      <p className="contact-mark-words px-6 text-center text-[0.6rem] tracking-[0.35em] text-ink/50 uppercase sm:text-xs">
        Building · Residential · Interior · Concept · Style
      </p>
    </div>
  );
}
