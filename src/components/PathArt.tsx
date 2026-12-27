import type { CareerPath } from "@/data/paths";

const BANNER_STOPS: Record<
  CareerPath["icon"],
  { from: string; mid: string; to: string; glow: string }
> = {
  headset: { from: "#ffe7a3", mid: "#f5b942", to: "#e08918", glow: "#fff4cc" },
  network: { from: "#9ec0ff", mid: "#5b8def", to: "#2f63d4", glow: "#d7e6ff" },
  cloud: { from: "#ddd4ff", mid: "#b7a6f5", to: "#7d68e0", glow: "#f0ebff" },
  shield: { from: "#8af0dc", mid: "#3ddec0", to: "#14b396", glow: "#d8fff6" },
  medical: { from: "#ffc2d6", mid: "#ff8fb3", to: "#ef5f92", glow: "#ffe4ee" },
  server: { from: "#ffe59a", mid: "#f5c542", to: "#d9a012", glow: "#fff3c4" },
  phone: { from: "#9ae0f8", mid: "#5ec8f0", to: "#1ea4d4", glow: "#d9f4fd" },
  health: { from: "#a8e8b2", mid: "#7bd389", to: "#3eae55", glow: "#ddf8e2" },
  keyboard: { from: "#ffc39a", mid: "#ff9a62", to: "#ef6d2e", glow: "#ffe6d4" },
};

function BannerArt({
  path,
  square,
}: {
  path: CareerPath;
  square: boolean;
}) {
  const stops = BANNER_STOPS[path.icon];
  const gradientId = `path-grad-${path.slug}${square ? "-sq" : ""}`;
  const glowId = `path-glow-${path.slug}${square ? "-sq" : ""}`;
  const height = square ? 160 : 88;
  const viewBox = square ? "0 0 160 160" : "0 0 160 88";

  return (
    <svg
      viewBox={viewBox}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={stops.from} />
          <stop offset="48%" stopColor={stops.mid} />
          <stop offset="100%" stopColor={stops.to} />
        </linearGradient>
        <radialGradient id={glowId} cx="18%" cy="12%" r="70%">
          <stop offset="0%" stopColor={stops.glow} stopOpacity="0.85" />
          <stop offset="100%" stopColor={stops.glow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="160" height={height} fill={`url(#${gradientId})`} />
      <rect width="160" height={height} fill={`url(#${glowId})`} />
      <PathTexture icon={path.icon} square={square} />
      <path
        d={
          square
            ? "M0 112c30-22 54-10 80 0s54 20 80 0v48H0Z"
            : "M0 58c28-16 52-8 80 0s52 16 80 0v30H0Z"
        }
        fill="rgba(255,255,255,0.2)"
      />
    </svg>
  );
}

function PathTexture({
  icon,
  square,
}: {
  icon: CareerPath["icon"];
  square: boolean;
}) {
  const ink = "rgba(20,21,26,0.16)";
  const lift = square ? 18 : 0;

  switch (icon) {
    case "headset":
      return (
        <g fill="none" stroke={ink} strokeWidth="1.6">
          <circle cx="128" cy={22 + lift} r="16" />
          <circle cx="128" cy={22 + lift} r="9" />
          <path d="M18 18c10 8 10 20 0 28" />
        </g>
      );
    case "network":
      return (
        <g fill={ink}>
          <circle cx="22" cy={18 + lift} r="3.2" />
          <circle cx="46" cy={34 + lift} r="3.2" />
          <circle cx="28" cy={52 + lift} r="3.2" />
          <circle cx="132" cy={20 + lift} r="3.2" />
          <circle cx="118" cy={42 + lift} r="3.2" />
          <path
            d={`M22 ${18 + lift} 46 ${34 + lift} 28 ${52 + lift}M132 ${20 + lift} 118 ${42 + lift}`}
            fill="none"
            stroke={ink}
            strokeWidth="1.5"
          />
        </g>
      );
    case "cloud":
      return (
        <g fill="rgba(255,255,255,0.28)">
          <circle cx="28" cy={24 + lift} r="12" />
          <circle cx="42" cy={28 + lift} r="9" />
          <circle cx="130" cy={22 + lift} r="14" />
        </g>
      );
    case "shield":
      return (
        <g fill="none" stroke={ink} strokeWidth="1.5">
          <path d={`M18 ${16 + lift}h18v18H18Z`} />
          <path d={`M124 ${18 + lift}h20v20h-20Z`} />
          <path d={`M27 ${16 + lift}v18M18 ${25 + lift}h18`} />
        </g>
      );
    case "medical":
      return (
        <g fill={ink}>
          <path d={`M24 ${16 + lift}h6v16h-6Z`} />
          <path d={`M19 ${21 + lift}h16v6H19Z`} />
          <path d={`M128 ${20 + lift}h6v16h-6Z`} />
          <path d={`M123 ${25 + lift}h16v6h-16Z`} />
        </g>
      );
    case "server":
      return (
        <g fill="none" stroke={ink} strokeWidth="1.6">
          <rect x="16" y={16 + lift} width="28" height="8" rx="2" />
          <rect x="16" y={28 + lift} width="28" height="8" rx="2" />
          <rect x="116" y={18 + lift} width="28" height="8" rx="2" />
          <rect x="116" y={30 + lift} width="28" height="8" rx="2" />
        </g>
      );
    case "phone":
      return (
        <g fill="none" stroke={ink} strokeWidth="1.6">
          <path d={`M20 ${22 + lift}c8 0 8 12 0 12`} />
          <path d={`M26 ${18 + lift}c14 0 14 20 0 20`} />
          <path d={`M140 ${22 + lift}c-8 0-8 12 0 12`} />
          <path d={`M134 ${18 + lift}c-14 0-14 20 0 20`} />
        </g>
      );
    case "health":
      return (
        <g fill="rgba(255,255,255,0.3)">
          <circle cx="26" cy={24 + lift} r="8" />
          <circle cx="134" cy={28 + lift} r="11" />
          <circle cx="118" cy={18 + lift} r="5" />
        </g>
      );
    case "keyboard":
      return (
        <g fill={ink}>
          {[0, 1, 2, 3].map((col) =>
            [0, 1].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={18 + col * 10}
                y={16 + lift + row * 10}
                width="7"
                height="7"
                rx="1.4"
              />
            )),
          )}
          {[0, 1, 2].map((col) => (
            <rect
              key={`r-${col}`}
              x={112 + col * 10}
              y={20 + lift}
              width="7"
              height="7"
              rx="1.4"
            />
          ))}
        </g>
      );
  }
}

function Icon({ name }: { name: CareerPath["icon"] }) {
  const common = {
    fill: "none",
    stroke: "#14151a",
    strokeWidth: 2.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "headset":
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
          <path d="M10 26v-4a14 14 0 0 1 28 0v4" {...common} />
          <rect x="7" y="24" width="8" height="12" rx="3" {...common} />
          <rect x="33" y="24" width="8" height="12" rx="3" {...common} />
          <path d="M33 36c0 4-4 6-9 6" {...common} />
        </svg>
      );
    case "network":
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
          <circle cx="24" cy="12" r="4" {...common} />
          <circle cx="12" cy="34" r="4" {...common} />
          <circle cx="36" cy="34" r="4" {...common} />
          <path d="M24 16v8M24 24 14 31M24 24l10 7" {...common} />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
          <path
            d="M16 34h18a8 8 0 0 0 0-16 11 11 0 0 0-21-2A7 7 0 0 0 16 34Z"
            {...common}
          />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
          <path d="M24 8 38 14v10c0 9-6 14-14 16-8-2-14-7-14-16V14Z" {...common} />
          <path d="m18 24 4 4 8-8" {...common} />
        </svg>
      );
    case "medical":
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
          <rect x="12" y="8" width="24" height="32" rx="4" {...common} />
          <path d="M24 16v16M16 24h16" {...common} />
        </svg>
      );
    case "server":
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
          <rect x="10" y="10" width="28" height="10" rx="2" {...common} />
          <rect x="10" y="24" width="28" height="10" rx="2" {...common} />
          <path d="M16 15h.01M16 29h.01M22 15h8M22 29h8" {...common} />
        </svg>
      );
    case "phone":
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
          <path
            d="M16 10h6l2 8-4 2a18 18 0 0 0 8 8l2-4 8 2v6c0 2-2 4-4 4C20 36 12 28 12 14c0-2 2-4 4-4Z"
            {...common}
          />
        </svg>
      );
    case "health":
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
          <path d="M24 38s-12-7-12-16a7 7 0 0 1 12-4 7 7 0 0 1 12 4c0 9-12 16-12 16Z" {...common} />
        </svg>
      );
    case "keyboard":
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
          <rect x="6" y="14" width="36" height="20" rx="3" {...common} />
          <path d="M12 20h.01M18 20h.01M24 20h.01M30 20h.01M36 20h.01M14 28h20" {...common} />
        </svg>
      );
  }
}

export function PathBanner({
  path,
  square = false,
}: {
  path: CareerPath;
  square?: boolean;
}) {
  return (
    <div
      className={`path-banner relative w-full overflow-hidden ${
        square ? "aspect-square rounded-[22px]" : "h-[88px] rounded-[18px]"
      }`}
    >
      <BannerArt path={path} square={square} />
      <div className="relative z-10 flex h-full items-center justify-center">
        <span className="path-banner-icon">
          <Icon name={path.icon} />
        </span>
      </div>
    </div>
  );
}
