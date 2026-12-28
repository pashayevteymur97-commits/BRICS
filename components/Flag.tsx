import type { Locale } from "@/i18n/config";

/**
 * Small inline SVG flags for the language picker (emoji flags don't show on
 * Windows, so these are drawn). Azerbaijan for az, the United Kingdom for en,
 * Russia for ru.
 */
export function Flag({ locale, className = "" }: { locale: Locale; className?: string }) {
  const common = { className: `h-3.5 w-5 shrink-0 rounded-[2px] ${className}`, "aria-hidden": true } as const;
  if (locale === "az") {
    return (
      <svg viewBox="0 0 60 30" preserveAspectRatio="none" {...common}>
        <rect width="60" height="10" fill="#00B5E2" />
        <rect y="10" width="60" height="10" fill="#EF3340" />
        <rect y="20" width="60" height="10" fill="#509E2F" />
        <circle cx="28" cy="15" r="4.5" fill="#fff" />
        <circle cx="29.2" cy="15" r="3.7" fill="#EF3340" />
        <path
          fill="#fff"
          d="M34.6 15l-1.47.55.47 1.5-1.42-.69-.85 1.33-.24-1.55-1.57-.12 1.36-.79-.6-1.45 1.45.6.79-1.36.12 1.57 1.55.24-1.33.85z"
        />
      </svg>
    );
  }
  if (locale === "ru") {
    return (
      <svg viewBox="0 0 9 6" preserveAspectRatio="none" {...common}>
        <rect width="9" height="2" fill="#fff" />
        <rect y="2" width="9" height="2" fill="#0039A6" />
        <rect y="4" width="9" height="2" fill="#D52B1E" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="none" {...common}>
      <clipPath id="flag-uk-clip">
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30m0-30L0 30" clipPath="url(#flag-uk-clip)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}
