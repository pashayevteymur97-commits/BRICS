/**
 * Short opening animation (about two seconds): the name rises letter by letter,
 * a line draws under it, then the black panel lifts away. Pure CSS, so it never
 * blocks the page; it only shows when the inline script in the layout adds
 * the "intro-on" class (first page of a visit).
 */
export function Intro() {
  const letters = "BRICS".split("");
  return (
    <div className="intro" aria-hidden>
      <div className="flex flex-col items-center">
        <p className="flex overflow-hidden text-5xl font-light tracking-[0.5em] text-white sm:text-7xl">
          {letters.map((l, i) => (
            <span key={i} className="intro-letter" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
              {l}
            </span>
          ))}
        </p>
        <span className="intro-line mt-6 h-px w-40 bg-white/60" />
        <p className="intro-tag mt-5 text-[0.65rem] tracking-[0.6em] text-white/60 uppercase">Interior design · Baku</p>
      </div>
    </div>
  );
}
