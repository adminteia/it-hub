export function Squiggle({
  color = "var(--blue)",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 40"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 30C14 8 24 8 34 20C44 32 54 32 64 18C74 4 84 4 94 16C100 23 104 23 116 12"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />
      {[
        [4, 30],
        [34, 20],
        [64, 18],
        [94, 16],
        [116, 12],
      ].map(([cx, cy], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r="4"
          fill="var(--surface)"
          stroke="var(--ink)"
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}

export function StickyNote({
  color = "var(--coral)",
  rotate = -8,
  className = "",
}: {
  color?: string;
  rotate?: number;
  className?: string;
}) {
  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div className="relative">
        <svg
          width="46"
          height="30"
          viewBox="0 0 46 30"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="2"
            y="2"
            width="42"
            height="26"
            rx="4"
            fill={color}
            stroke="var(--ink)"
            strokeWidth="2.5"
          />
        </svg>
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          className="absolute -bottom-2 -left-2"
          aria-hidden="true"
        >
          <path
            d="M12 2L2 6L7 8L9 12L12 2Z"
            fill={color}
            stroke="var(--ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
