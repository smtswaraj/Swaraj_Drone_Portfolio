export default function BrandLogo({ size = 42, badge = false, className = "" }) {
  const rotors = [
    { cx: 10.5, cy: 10.5, angle: -25 },
    { cx: 53.5, cy: 10.5, angle: 25 },
    { cx: 10.5, cy: 53.5, angle: 25 },
    { cx: 53.5, cy: 53.5, angle: -25 },
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`brand-logo ${className}`.trim()}
      aria-hidden="true"
    >
      {badge && (
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          rx="14"
          fill="#090e0d"
          stroke="rgba(255, 255, 255, 0.14)"
          strokeWidth="1.2"
        />
      )}

      {/* Swept quadcopter arms */}
      <g stroke="#f4f3ed" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.9">
        <line x1="10.5" y1="10.5" x2="17" y2="20.5" />
        <line x1="53.5" y1="10.5" x2="47" y2="20.5" />
        <line x1="10.5" y1="53.5" x2="17" y2="43.5" />
        <line x1="53.5" y1="53.5" x2="47" y2="43.5" />
      </g>

      {/* Spinning rotors */}
      {rotors.map(({ cx, cy, angle }) => (
        <g key={`${cx}-${cy}`} className="brand-logo-rotor">
          <circle
            cx={cx}
            cy={cy}
            r="7.2"
            stroke="rgba(213, 243, 106, 0.24)"
            strokeWidth="0.9"
          />
          <circle
            cx={cx}
            cy={cy}
            r="7.2"
            stroke="#d5f36a"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="12.5 10.12"
            transform={`rotate(${angle} ${cx} ${cy})`}
          />
          <circle cx={cx} cy={cy} r="2.1" fill="#d5f36a" />
        </g>
      ))}

      {/* Front camera gimbal */}
      <path
        d="M 28.4 19.6 L 29.6 16.1 H 34.4 L 35.6 19.6 Z"
        fill="#131c19"
        stroke="#f4f3ed"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="17.8" r="1.25" fill="#d5f36a" />

      {/* Central chamfered fuselage */}
      <path
        d="M 18 19.5 H 46 L 49.5 23 V 41 L 46 44.5 H 18 L 14.5 41 V 23 Z"
        fill="#0b110f"
        stroke="rgba(244, 243, 237, 0.34)"
        strokeWidth="1.2"
      />

      {/* Tail status beacon */}
      <rect x="28.5" y="43.7" width="7" height="1.6" rx="0.8" fill="#d5f36a" />

      {/* Geometric SN monogram */}
      <path
        d="M 29.8 24.6 H 21.8 A 2.2 2.2 0 0 0 19.6 26.8 V 29.8 A 2.2 2.2 0 0 0 21.8 32 H 27.2 A 2.2 2.2 0 0 1 29.4 34.2 V 37.2 A 2.2 2.2 0 0 1 27.2 39.4 H 19"
        stroke="#f4f3ed"
        strokeWidth="3.2"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
      <path
        d="M 34.2 41 V 23 H 37.5 L 42.8 33.4 V 23 H 46 V 41 H 42.7 L 37.4 30.6 V 41 Z"
        fill="#f4f3ed"
      />
    </svg>
  );
}
