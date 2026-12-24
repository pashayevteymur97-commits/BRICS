import { TAGLINE_DOTS, TAGLINE_PATH } from "./logo-tagline";

/**
 * Opening animation with the full BRICS logo (about 5 seconds): the bronze "B"
 * is drawn line by line, then the letters of BRICS, the rule and the tagline
 * appear, and the black panel lifts away. Pure CSS, so it never blocks the
 * page; it only shows when the inline script in the layout adds the
 * "intro-on" class (first page of a visit).
 *
 * Geometry is the approved logo, the same as public/brand/logo-on-dark.svg.
 */
const BRONZE = "#C4A273";
const INK = "#F5F3EF";

const letters = [
  "M0 3 H45 A23.5 23.5 0 0 1 45 50 H0 M0 50 H56 A23.5 23.5 0 0 1 56 97 H0",
  "M122.8 3 H166.8 A23.5 23.5 0 0 1 166.8 50 H125.8 V100",
  "M251.61 0 V100",
  "M373.41 19.8 A47 47 0 1 0 373.41 80.2",
  "M478.21 12 C470.21 4 458.21 3 445.21 3 C426.21 3 416.21 13 416.21 26 C416.21 41 430.21 46 446.21 50 C464.21 54 480.21 60 480.21 75 C480.21 90 466.21 97 446.21 97 C430.21 97 418.21 92 410.21 84",
];

const v = (vars: Record<string, string>) => vars as React.CSSProperties;

export function Intro() {
  return (
    <div className="intro" aria-hidden>
      <svg viewBox="-2 5.29 600.36 151.42" className="w-[84vw] max-w-[780px] overflow-visible" fill="none">
        {/* Bronze B: outline and bowls, then the door leaf and its dotted swing */}
        <g transform="translate(-7.290 0) scale(1.2462)" stroke={BRONZE} strokeWidth={4.3}>
          <path
            className="intro-draw"
            style={v({ "--d": "200ms", "--t": "2s" })}
            pathLength={1}
            d="M30 122 H8 V8 H62 A24 24 0 0 1 62 56 H8 M8 56 H62 A33 33 0 0 1 62 122 H56.71"
          />
          <g className="intro-fade" style={v({ "--d": "1900ms" })}>
            <path d="M57.355 124.15 V92.28" strokeWidth={1.29} />
            <path d="M56.71 92.71 A27.14 27.14 0 0 0 29.57 119.85" strokeWidth={0.86} strokeDasharray="2.151 2.347" />
          </g>
        </g>

        {/* BRICS, letter by letter */}
        <g transform="translate(166.833 7.290) scale(0.8889)" stroke={INK} strokeWidth={6}>
          {letters.map((d, i) => (
            <path
              key={i}
              className="intro-draw"
              style={v({ "--d": `${1100 + i * 240}ms`, "--t": "1.2s" })}
              pathLength={1}
              d={d}
            />
          ))}
          {/* R leg is a filled shape, so it fades in with the R */}
          <path
            className="intro-fade"
            style={v({ "--d": "1600ms" })}
            d="M155.96 50 H163.64 L203.64 100 H195.96 Z"
            fill={INK}
            stroke="none"
          />
        </g>

        {/* Rule with end ticks */}
        <path
          className="intro-rule"
          d="M167.33 114.18 V126.18 M166.83 120.18 H596.36 M595.86 114.18 V126.18"
          stroke={BRONZE}
          strokeWidth={1}
        />

        {/* Tagline */}
        <g className="intro-fade" style={v({ "--d": "3100ms" })} fill={BRONZE}>
          <path d={TAGLINE_PATH} />
          {TAGLINE_DOTS.map(([cx, cy, r]) => (
            <circle key={cx} cx={cx} cy={cy} r={r} />
          ))}
        </g>
      </svg>
    </div>
  );
}
