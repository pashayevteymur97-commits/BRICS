/**
 * BRICS mark: the letter B drawn as a floor plan, with a door opening
 * in the lower wall. Uses currentColor, so it follows the text colour.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 106 130"
      fill="none"
      stroke="currentColor"
      strokeWidth={7}
      strokeLinecap="square"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 8 V122 H30" />
      <path d="M8 8 H64 A29 29 0 0 1 64 66 H8" />
      <path d="M8 66 H70 A28 28 0 0 1 70 122 H58" />
      <path d="M58 122 V94" strokeWidth={3.5} />
      <path d="M58 94 A28 28 0 0 0 30 122" strokeWidth={2} strokeDasharray="3 3" />
    </svg>
  );
}

/** Mark + "BRICS" wordmark, with the five-word tagline under it when shown. */
export function Logo({ showTagline = false }: { showTagline?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="h-8 w-auto shrink-0 lg:h-9" />
      <span className="flex flex-col">
        <span className="text-xl leading-none font-medium tracking-[0.18em] uppercase">BRICS</span>
        {showTagline && (
          <span className="mt-1.5 hidden border-t border-current/40 pt-1 text-[9px] leading-none tracking-[0.18em] text-muted uppercase xl:block">
            Building · Residential · Interior · Concept · Style
          </span>
        )}
      </span>
    </span>
  );
}
