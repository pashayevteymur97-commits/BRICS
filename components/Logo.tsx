/**
 * BRICS logo, approved version (December 2026).
 *
 * - LogoMark: the letter B drawn as a floor plan with an open door. The upper
 *   bowl is smaller than the lower one on purpose.
 * - Wordmark: BRICS in drawn letters (not a font). B and R are open on the left.
 * - Colours: the mark is bronze (--color-bronze), the word follows the text colour.
 *
 * Do not retype the word in a font and do not add "Interior" or "Group" to it.
 * Ready-made files for print and social media are in public/brand.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="5 5 93 120" fill="none" stroke="currentColor" strokeWidth={4.6} className={className} aria-hidden="true">
      <path d="M30 122 H8 V8 H62 A24 24 0 0 1 62 56 H8 M8 56 H62 A33 33 0 0 1 62 122 H56.62" />
      <path d="M57.31 124.3 V92.16" strokeWidth={1.38} />
      <path d="M56.62 92.62 A27.08 27.08 0 0 0 29.54 119.7" strokeWidth={0.92} strokeDasharray="2.146 2.341" />
    </svg>
  );
}

/** The word BRICS. `letterClassName` lets the opening intro animate each letter. */
export function Wordmark({ className, letterClassName }: { className?: string; letterClassName?: string }) {
  const letters = [
    <path key="b" d="M0 3 H45 A23.5 23.5 0 0 1 45 50 H0 M0 50 H56 A23.5 23.5 0 0 1 56 97 H0" />,
    <g key="r">
      <path d="M122.8 3 H166.8 A23.5 23.5 0 0 1 166.8 50 H125.8 V100" />
      <path d="M155.96 50 H163.64 L203.64 100 H195.96 Z" fill="currentColor" stroke="none" />
    </g>,
    <path key="i" d="M251.61 0 V100" />,
    <path key="c" d="M373.41 19.8 A47 47 0 1 0 373.41 80.2" />,
    <path
      key="s"
      d="M478.21 12 C470.21 4 458.21 3 445.21 3 C426.21 3 416.21 13 416.21 26 C416.21 41 430.21 46 446.21 50 C464.21 54 480.21 60 480.21 75 C480.21 90 466.21 97 446.21 97 C430.21 97 418.21 92 410.21 84"
    />,
  ];
  return (
    <svg viewBox="0 0 484 100" fill="none" stroke="currentColor" strokeWidth={6} className={className} aria-hidden="true">
      {letters.map((letter, i) => (
        <g key={letter.key} className={letterClassName} style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
          {letter}
        </g>
      ))}
    </svg>
  );
}

/**
 * Mark + word for the header. The five-word line is left out here because it is
 * unreadable at this size; the full logo is public/brand/logo-on-dark.svg (footer).
 */
export function Logo() {
  return (
    <span className="flex items-center gap-3 lg:gap-4">
      <LogoMark className="h-9 w-auto shrink-0 text-bronze lg:h-11" />
      <Wordmark className="h-5 w-auto lg:h-[1.6rem]" />
    </span>
  );
}
