/** Rotating circular text badge with a globe glyph. */
export function Globe2Badge({ text, label }: { text: string; label: string }) {
  return (
    <div className="relative grid h-32 w-32 place-items-center rounded-full bg-emerald-500 text-forest-950 shadow-lift sm:h-36 sm:w-36">
      <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id="circle-text" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text fontSize="6.9" fontWeight="700" letterSpacing="0.9" fill="currentColor" textLength="236" lengthAdjust="spacingAndGlyphs">
          <textPath href="#circle-text">{text}</textPath>
        </text>
      </svg>
      <span className="grid h-14 w-14 place-items-center rounded-full bg-forest-900 text-emerald-300">
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </svg>
      </span>
      <span className="sr-only">{label}</span>
    </div>
  );
}
