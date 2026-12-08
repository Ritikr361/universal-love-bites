/** Naya logo nishaan: gold infinity + piping bag (dots) + cream rosette + do dil.
 *  Asli acrylic logo ka idea, saaf karke (brand/logo.html dekho). */
export function BrandMark({ className = "", id = "bm", draw = false }: { className?: string; id?: string; draw?: boolean }) {
  const g = `${id}-gold`;
  const d = `${id}-dots`;
  return (
    <svg viewBox="0 -6 200 130" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9CF94" />
          <stop offset=".55" stopColor="#C8A15A" />
          <stop offset="1" stopColor="#A98039" />
        </linearGradient>
        <pattern id={d} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <circle cx="2.5" cy="2.5" r="0.9" fill="#6E1A2C" />
        </pattern>
      </defs>
      <path
        className={draw ? "draw" : ""}
        pathLength={1}
        d="M100 70C88 54 78 42 62 42A28 28 0 0 0 62 98C78 98 88 86 100 70C112 54 122 42 138 42A28 28 0 0 1 138 98C122 98 112 86 100 70Z"
        fill="none"
        stroke={`url(#${g})`}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <g className={draw ? "pop" : ""}>
        <path d="M50 26 C58 14 72 6 86 4 L103 64 L97 66 Z" fill="#FBF6EF" stroke={`url(#${g})`} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M50 26 C58 14 72 6 86 4 L103 64 L97 66 Z" fill={`url(#${d})`} opacity=".6" />
        <path d="M57 22 C64 14 74 9 84 8" fill="none" stroke={`url(#${g})`} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M50 26 C44 20 46 12 52 10 C54 16 56 20 58 21 M86 4 C88 -2 96 -1 98 2 C93 4 90 6 88 8" fill={`url(#${g})`} stroke={`url(#${g})`} strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M96.5 65 L103.5 62.5 L106.5 70 L100 72.5 Z" fill={`url(#${g})`} />
        <g transform="translate(104 79)">
          <circle r="8.5" fill="#FBF6EF" stroke={`url(#${g})`} strokeWidth="1.8" />
          <path d="M-4.5 1 q1 -6 6 -4.5 q4.5 1.5 2 5.5 q-2.5 3 -5.5 1" fill="none" stroke={`url(#${g})`} strokeWidth="1.6" strokeLinecap="round" />
        </g>
        <path d="M150 22c-1.5-3-6-2-5 1.5.5 2 3 3.5 5 5 2-1.5 4.5-3 5-5 1-3.5-3.5-4.5-5-1.5Z" fill="#C8A15A" />
        <path d="M164 32c-1-2-4-1.3-3.3 1 .3 1.3 2 2.3 3.3 3.3 1.3-1 3-2 3.3-3.3.7-2.3-2.3-3-3.3-1Z" fill="#C8A15A" opacity=".7" />
      </g>
    </svg>
  );
}
