import type { Art } from "@/content/cakes";

/** Asli photo aane tak har cake ka drawn chitra. Rang aur sajawat cakes.ts se aate hain. */
export function CakeArt({ art, label, text }: { art: Art; label: string; text?: string }) {
  const side = art.side ?? art.cream;
  const gid = "g" + Array.from(label).reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);
  const mini = art.mini;
  const two = art.tiers === 2 && !mini;
  // body box (bottom tier)
  const w = mini ? 190 : 250;
  const h = mini ? 120 : two ? 120 : 160;
  const x = 200 - w / 2;
  const base = 400;
  const y = base - h;
  const top2 = { w: 160, h: 100 };
  const topY = two ? y - top2.h : y;
  const topW = two ? top2.w : w;
  const topX = 200 - topW / 2;

  const decor = () => {
    const a = art.accent;
    switch (art.decor) {
      case "hearts":
        return [-50, -18, 16, 48].map((d, i) => (
          <path key={i} transform={`translate(${200 + d} ${topY + 14 + (i % 2) * 8}) scale(.9)`} d="M0 4c-3-6-12-4-10 3 1 4 6 7 10 10 4-3 9-6 10-10 2-7-7-9-10-3Z" fill={a} />
        ));
      case "petals":
        return (
          <g>
            {Array.from({ length: 14 }, (_, i) => {
              const px = topX + 20 + ((i * 37) % (topW - 40));
              const py = topY + 6 + ((i * 13) % 14);
              return <ellipse key={i} cx={px} cy={py} rx={7} ry={3.5} transform={`rotate(${(i * 47) % 180} ${px} ${py})`} fill={i % 3 ? a : "#8BA86A"} opacity={i % 3 ? 0.85 : 0.9} />;
            })}
          </g>
        );
      case "spheres":
        return (
          <g>
            <circle cx={200 - 30} cy={topY - 14} r={18} fill={a} />
            <circle cx={200 + 4} cy={topY - 22} r={24} fill="#E9C9CF" />
            <circle cx={200 + 34} cy={topY - 10} r={14} fill="#C8A15A" />
            <circle cx={200 - 2} cy={topY - 30} r={6} fill="#fff" opacity=".6" />
          </g>
        );
      case "drip":
        return (
          <path
            d={`M${topX} ${topY + 4} ${Array.from({ length: 8 }, (_, i) => {
              const step = topW / 8;
              const dh = 14 + ((i * 17) % 22);
              return `q${step / 4} ${dh} ${step / 2} 0 q${step / 4} -4 ${step / 2} 0`;
            }).join(" ")} V${topY - 4} H${topX} Z`}
            fill={a}
          />
        );
      case "rosettes":
        return Array.from({ length: 7 }, (_, i) => (
          <circle key={i} cx={topX + 18 + i * ((topW - 36) / 6)} cy={topY + 2} r={9} fill={a} opacity=".9" />
        ));
      case "berries":
        return Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={200 - 60 + ((i * 29) % 120)} cy={topY + 2 - ((i * 7) % 10)} r={7} fill={a} />
        ));
      case "gold":
      default:
        return (
          <g>
            <rect x={198} y={topY - 70} width={3} height={60} fill="#B8914A" />
            <circle cx={200} cy={topY - 78} r={20} fill="none" stroke="#C8A15A" strokeWidth={4} />
            {Array.from({ length: 26 }, (_, i) => {
              const r1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
              const r2 = Math.abs(Math.sin(i * 78.233) * 12345.678) % 1;
              return <circle key={i} cx={topX + 12 + r1 * (topW - 24)} cy={topY + 14 + r2 * r2 * (h - 34)} r={1.6 + r1 * 1.4} fill="#C8A15A" />;
            })}
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={art.bg} />
          <stop offset="1" stopColor="#E9DCCB" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#${gid})`} />
      <g transform={`translate(200 250) scale(${mini ? 1.45 : 1.1}) translate(-200 ${mini ? -330 : -285})`}>
      <ellipse cx="200" cy={base + 28} rx={w / 2 + 70} ry="16" fill="#2A1418" opacity=".12" />
      {/* stand */}
      <rect x={200 - (w / 2 + 40)} y={base} width={w + 80} height="12" rx="6" fill="#FFFDF8" />
      <rect x={200 - (w / 2 + 40)} y={base + 8} width={w + 80} height="5" rx="2.5" fill="#C8A15A" />
      <path d={`M185 ${base + 12} h30 l10 40 h-50 z`} fill="#F1E6D6" />
      {/* bottom tier */}
      <rect x={x} y={y} width={w} height={h} rx="8" fill={art.cream} />
      <rect x={x + w * 0.72} y={y} width={w * 0.28} height={h} rx="8" fill={side} opacity=".9" />
      <rect x={x} y={y - 6} width={w} height="14" rx="7" fill={art.cream} />
      {two && (
        <g>
          <rect x={topX} y={topY} width={topW} height={top2.h} rx="8" fill={art.cream} />
          <rect x={topX + topW * 0.72} y={topY} width={topW * 0.28} height={top2.h} rx="8" fill={side} opacity=".9" />
          <rect x={topX} y={topY - 6} width={topW} height="14" rx="7" fill={art.cream} />
        </g>
      )}
      <rect x={x} y={base - 10} width={w} height="5" fill={art.accent} opacity=".35" />
      {decor()}
      {text && (
        <text x={200 - w * 0.08} y={y + h * 0.62} textAnchor="middle" style={{ fontFamily: "var(--font-hand)" }} fontSize={Math.min(mini ? 30 : 38, (w * 1.5) / Math.max(text.length, 1))} fill={art.textColor ?? "#6E1A2C"}>
          {text}
        </text>
      )}
      </g>
    </svg>
  );
}
