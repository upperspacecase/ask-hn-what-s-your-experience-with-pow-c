export default function PressArt() {
  return (
    <div className="relative aspect-[4/5] w-full border-[1.5px] border-ink overflow-hidden bg-ink">
      <svg
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#847059" />
            <stop offset="55%" stopColor="#2a231c" />
            <stop offset="100%" stopColor="#120f0c" />
          </linearGradient>
          <radialGradient id="glow" cx="30%" cy="30%" r="60%">
            <stop offset="0%" stopColor="rgba(239,232,216,0.55)" />
            <stop offset="100%" stopColor="rgba(239,232,216,0)" />
          </radialGradient>
          <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(115)">
            <rect width="4" height="4" fill="transparent" />
            <rect width="1.1" height="4" fill="rgba(239,232,216,0.08)" />
          </pattern>
        </defs>

        <rect width="400" height="500" fill="url(#metal)" />
        <rect width="400" height="500" fill="url(#hatch)" />

        {/* concentric printing-press rollers / drums */}
        <g stroke="rgba(239,232,216,0.22)" fill="none">
          <circle cx="135" cy="180" r="110" strokeWidth="1.2" />
          <circle cx="135" cy="180" r="82" strokeWidth="1" />
          <circle cx="135" cy="180" r="55" strokeWidth="1" />
          <circle cx="135" cy="180" r="28" strokeWidth="1.4" />
        </g>
        <circle cx="135" cy="180" r="6" fill="#efe8d8" opacity="0.85" />

        <g stroke="rgba(239,232,216,0.14)" fill="none" strokeWidth="1">
          {Array.from({ length: 24 }).map((_, i) => {
            const a = (i / 24) * Math.PI * 2;
            const x1 = 135 + Math.cos(a) * 28;
            const y1 = 180 + Math.sin(a) * 28;
            const x2 = 135 + Math.cos(a) * 110;
            const y2 = 180 + Math.sin(a) * 110;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
          })}
        </g>

        {/* secondary wheel */}
        <g stroke="rgba(239,232,216,0.28)" fill="none">
          <circle cx="305" cy="340" r="70" strokeWidth="1.2" />
          <circle cx="305" cy="340" r="44" strokeWidth="1" />
          <circle cx="305" cy="340" r="16" strokeWidth="1.2" />
        </g>
        <circle cx="305" cy="340" r="3.5" fill="#efe8d8" opacity="0.85" />

        {/* belts / frame */}
        <g stroke="rgba(239,232,216,0.3)" strokeWidth="2" fill="none">
          <line x1="20" y1="430" x2="380" y2="430" />
          <line x1="20" y1="438" x2="380" y2="438" opacity="0.5" />
        </g>

        <rect width="400" height="500" fill="url(#glow)" />

        {/* punched label */}
        <g>
          <rect x="24" y="24" width="140" height="26" fill="#efe8d8" />
          <text x="34" y="42" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#151311" letterSpacing="2">
            POW-C · PRESS N°04
          </text>
        </g>
      </svg>
    </div>
  );
}
