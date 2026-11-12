// Original illustration: a stylised yellow car racing left to right, speed lines
// behind it and foam bubbles drifting above. Animated by HeroStage via data-hero-*.
const bubbles = [
  { cx: 120, cy: 92, r: 12 },
  { cx: 210, cy: 52, r: 8 },
  { cx: 300, cy: 78, r: 14 },
  { cx: 395, cy: 44, r: 9 },
  { cx: 455, cy: 96, r: 11 },
  { cx: 70, cy: 150, r: 7 },
];

const speedLines = [
  { y: 140, x: 6, w: 120 },
  { y: 164, x: 0, w: 150 },
  { y: 188, x: 10, w: 100 },
  { y: 212, x: 0, w: 140 },
];

export function HeroArt() {
  return (
    <svg
      viewBox="0 0 520 300"
      role="img"
      aria-label="Illustration of a yellow car speeding through foam bubbles"
      className="h-auto w-full max-w-xl"
    >
      <g aria-hidden>
        {speedLines.map((l) => (
          <rect
            key={l.y}
            data-hero-speed
            x={l.x}
            y={l.y}
            width={l.w}
            height={7}
            rx={3.5}
            fill="white"
            opacity={0.8}
          />
        ))}
      </g>

      <g data-hero-car>
        <ellipse cx="270" cy="258" rx="200" ry="9" fill="#0b1a3a" opacity="0.35" />
        <path
          d="M96 218 L106 176 Q114 160 140 156 L196 150 Q224 112 268 110 L338 110 Q374 114 392 152 L440 160 Q468 166 474 196 L476 222 Q477 236 462 236 L112 236 Q94 236 96 218 Z"
          fill="#ffd21f"
        />
        <path d="M214 152 Q232 126 266 124 L336 124 Q362 128 376 152 Z" fill="#1b3784" />
        <path d="M296 124 L304 152" stroke="#ffd21f" strokeWidth="6" />
        <rect x="438" y="176" width="28" height="12" rx="6" fill="white" />
        <path d="M122 196 L158 196" stroke="#f2b705" strokeWidth="5" strokeLinecap="round" />
        <circle cx="170" cy="238" r="27" fill="#0b1a3a" />
        <circle cx="170" cy="238" r="12" fill="white" />
        <circle cx="400" cy="238" r="27" fill="#0b1a3a" />
        <circle cx="400" cy="238" r="12" fill="white" />
      </g>

      <g aria-hidden>
        {bubbles.map((b) => (
          <circle
            key={`${b.cx}-${b.cy}`}
            data-hero-bubble
            cx={b.cx}
            cy={b.cy}
            r={b.r}
            fill="white"
            fillOpacity={0.25}
            stroke="white"
            strokeOpacity={0.9}
            strokeWidth={2}
          />
        ))}
      </g>
    </svg>
  );
}
