/**
 * Contact page panel: the bronze "B" draws itself, then the door at its foot
 * swings open (and later closes and opens again, slowly). Pure SVG and CSS.
 *
 * In the logo the gap in the bottom line (x 29.54 to 56.62) is a doorway: the
 * door is hinged at (56.62, 119.7). Closed, it lies across the gap; open, it
 * stands upright, and the dashed arc shows its swing.
 */
export function ContactMark() {
  return (
    <div className="contact-mark relative flex aspect-[4/5] w-full flex-col items-center justify-center gap-10 border border-ink/10 bg-white/[0.02]">
      <svg viewBox="5 5 93 120" fill="none" stroke="currentColor" className="h-[56%] w-auto overflow-visible text-bronze" aria-hidden="true">
        <defs>
          <mask id="door-swing" maskUnits="userSpaceOnUse" x="0" y="80" width="70" height="50">
            <path pathLength={1} className="door-swing-mask" stroke="#fff" strokeWidth={4} d="M29.54 119.7 A27.08 27.08 0 0 1 56.62 92.62" />
          </mask>
        </defs>
        <path pathLength={1} strokeWidth={2.2} className="b-line" d="M30 122 H8 V8 H62 A24 24 0 0 1 62 56 H8 M8 56 H62 A33 33 0 0 1 62 122 H56.62" />
        <path mask="url(#door-swing)" strokeWidth={0.7} strokeDasharray="2.146 2.341" d="M56.62 92.62 A27.08 27.08 0 0 0 29.54 119.7" />
        <g className="door-leaf">
          <path strokeWidth={1.4} strokeLinecap="round" d="M56.62 119.7 V92.62" />
        </g>
      </svg>
      <p className="contact-mark-words px-6 text-center text-[0.6rem] tracking-[0.35em] text-ink/50 uppercase sm:text-xs">
        Building · Residential · Interior · Concept · Style
      </p>
    </div>
  );
}
