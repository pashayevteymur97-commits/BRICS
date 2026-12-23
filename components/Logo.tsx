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
      <path d="M116 3 H160 A23.5 23.5 0 0 1 160 50 H119 V100" />
      <path d="M149.16 50 H156.84 L196.84 100 H189.16 Z" fill="currentColor" stroke="none" />
    </g>,
    <path key="i" d="M238 0 V100" />,
    <path key="c" d="M353 19.8 A47 47 0 1 0 353 80.2" />,
    <path
      key="s"
      d="M451 12 C443 4 431 3 418 3 C399 3 389 13 389 26 C389 41 403 46 419 50 C437 54 453 60 453 75 C453 90 439 97 419 97 C403 97 391 92 383 84"
    />,
  ];
  return (
    <svg viewBox="0 0 457 100" fill="none" stroke="currentColor" strokeWidth={6} className={className} aria-hidden="true">
      {letters.map((letter, i) => (
        <g key={letter.key} className={letterClassName} style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
          {letter}
        </g>
      ))}
    </svg>
  );
}

/** Mark + word, with the dimension line and the five words under it on wide screens. */
export function Logo({ showTagline = false }: { showTagline?: boolean }) {
  return (
    <span className="flex items-center gap-3 lg:gap-4">
      <LogoMark className="h-9 w-auto shrink-0 text-bronze lg:h-11" />
      <span className="flex flex-col">
        <Wordmark className="h-5 w-auto self-start lg:h-[1.35rem]" />
        {showTagline && (
          <span className="hidden xl:block">
            <span className="mt-1.5 flex h-1.5 items-center border-x border-bronze">
              <span className="h-px flex-1 bg-bronze" />
            </span>
            <span className="mt-1 block text-[8px] leading-none tracking-[0.12em] whitespace-nowrap text-muted uppercase">
              Building · Residential · Interior · Concept · Style
            </span>
          </span>
        )}
      </span>
    </span>
  );
}
