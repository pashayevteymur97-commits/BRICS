import { LogoMark, Wordmark } from "./Logo";

/**
 * Short opening animation (about two seconds): the logo rises letter by letter,
 * a line draws under it, then the black panel lifts away. Pure CSS, so it never
 * blocks the page; it only shows when the inline script in the layout adds
 * the "intro-on" class (first page of a visit).
 */
export function Intro() {
  return (
    <div className="intro" aria-hidden>
      <div className="flex flex-col items-center">
        <LogoMark className="intro-mark mb-8 h-24 w-auto text-bronze sm:h-28" />
        <Wordmark className="h-12 w-auto text-white sm:h-16" letterClassName="intro-letter" />
        <span className="intro-line mt-6 h-px w-40 bg-white/60" />
        <p className="intro-tag mt-5 text-[0.65rem] tracking-[0.6em] text-white/60 uppercase">Interior design · Baku</p>
      </div>
    </div>
  );
}
