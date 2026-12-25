import type { CareerPath } from "@/data/paths";

function Icon({
  name,
  size = "h-9 w-9",
}: {
  name: CareerPath["icon"];
  size?: string;
}) {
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
        <svg viewBox="0 0 48 48" className={size} aria-hidden="true">
          <path d="M10 26v-4a14 14 0 0 1 28 0v4" {...common} />
          <rect x="7" y="24" width="8" height="12" rx="3" {...common} />
          <rect x="33" y="24" width="8" height="12" rx="3" {...common} />
          <path d="M33 36c0 4-4 6-9 6" {...common} />
        </svg>
      );
    case "network":
      return (
        <svg viewBox="0 0 48 48" className={size} aria-hidden="true">
          <circle cx="24" cy="12" r="4" {...common} />
          <circle cx="12" cy="34" r="4" {...common} />
          <circle cx="36" cy="34" r="4" {...common} />
          <path d="M24 16v8M24 24 14 31M24 24l10 7" {...common} />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 48 48" className={size} aria-hidden="true">
          <path
            d="M16 34h18a8 8 0 0 0 0-16 11 11 0 0 0-21-2A7 7 0 0 0 16 34Z"
            {...common}
          />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 48 48" className={size} aria-hidden="true">
          <path
            d="M24 8 38 14v10c0 9-6 14-14 16-8-2-14-7-14-16V14Z"
            {...common}
          />
          <path d="m18 24 4 4 8-8" {...common} />
        </svg>
      );
    case "medical":
      return (
        <svg viewBox="0 0 48 48" className={size} aria-hidden="true">
          <rect x="12" y="8" width="24" height="32" rx="4" {...common} />
          <path d="M24 16v16M16 24h16" {...common} />
        </svg>
      );
    case "server":
      return (
        <svg viewBox="0 0 48 48" className={size} aria-hidden="true">
          <rect x="10" y="10" width="28" height="10" rx="2" {...common} />
          <rect x="10" y="24" width="28" height="10" rx="2" {...common} />
          <path d="M16 15h.01M16 29h.01M22 15h8M22 29h8" {...common} />
        </svg>
      );
    case "phone":
      return (
        <svg viewBox="0 0 48 48" className={size} aria-hidden="true">
          <path
            d="M16 10h6l2 8-4 2a18 18 0 0 0 8 8l2-4 8 2v6c0 2-2 4-4 4C20 36 12 28 12 14c0-2 2-4 4-4Z"
            {...common}
          />
        </svg>
      );
    case "health":
      return (
        <svg viewBox="0 0 48 48" className={size} aria-hidden="true">
          <path
            d="M24 38s-12-7-12-16a7 7 0 0 1 12-4 7 7 0 0 1 12 4c0 9-12 16-12 16Z"
            {...common}
          />
        </svg>
      );
    case "keyboard":
      return (
        <svg viewBox="0 0 48 48" className={size} aria-hidden="true">
          <rect x="6" y="14" width="36" height="20" rx="3" {...common} />
          <path
            d="M12 20h.01M18 20h.01M24 20h.01M30 20h.01M36 20h.01M14 28h20"
            {...common}
          />
        </svg>
      );
  }
}

const SHADE = "#14151a";

/* Each path gets its own cover layout so the grid reads like a shelf of
   album covers instead of a row of identical color blocks. */
function CoverShapes({ path }: { path: CareerPath }) {
  const dark = `color-mix(in srgb, ${path.banner} 62%, ${SHADE})`;
  const light = `color-mix(in srgb, ${path.banner} 55%, #ffffff)`;
  switch (path.icon) {
    case "headset":
      return (
        <>
          <circle cx="132" cy="22" r="54" style={{ fill: light }} />
          <circle cx="132" cy="22" r="30" style={{ fill: path.banner }} />
          <rect x="-10" y="96" width="190" height="10" style={{ fill: dark }} />
          <rect x="-10" y="112" width="190" height="4" style={{ fill: dark }} />
        </>
      );
    case "network":
      return (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1={-20 + i * 40}
              y1="160"
              x2={60 + i * 40}
              y2="-20"
              strokeWidth="14"
              style={{ stroke: dark }}
              opacity={0.55}
            />
          ))}
          <circle cx="40" cy="38" r="9" style={{ fill: light }} />
          <circle cx="122" cy="112" r="6" style={{ fill: light }} />
        </>
      );
    case "cloud":
      return (
        <>
          <ellipse cx="30" cy="140" rx="90" ry="44" style={{ fill: light }} />
          <ellipse
            cx="140"
            cy="150"
            rx="70"
            ry="38"
            style={{ fill: dark }}
            opacity={0.5}
          />
          <circle cx="128" cy="34" r="12" style={{ fill: light }} />
        </>
      );
    case "shield":
      return (
        <>
          <path
            d="M-10 -10 L170 150 L170 -10 Z"
            style={{ fill: dark }}
            opacity={0.45}
          />
          <path d="M120 -10 L170 40 L170 -10 Z" style={{ fill: light }} />
          <rect
            x="18"
            y="118"
            width="40"
            height="6"
            rx="3"
            style={{ fill: light }}
          />
        </>
      );
    case "medical":
      return (
        <>
          <rect
            x="96"
            y="-20"
            width="34"
            height="200"
            style={{ fill: light }}
          />
          <rect
            x="-20"
            y="46"
            width="200"
            height="34"
            style={{ fill: light }}
            opacity={0.7}
          />
          <circle
            cx="30"
            cy="124"
            r="22"
            style={{ fill: dark }}
            opacity={0.5}
          />
        </>
      );
    case "server":
      return (
        <>
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x="88"
              y={14 + i * 30}
              width="80"
              height="20"
              rx="4"
              style={{ fill: i % 2 ? light : dark }}
              opacity={0.75}
            />
          ))}
        </>
      );
    case "phone":
      return (
        <>
          {[70, 50, 30].map((r) => (
            <circle
              key={r}
              cx="140"
              cy="20"
              r={r}
              fill="none"
              strokeWidth="8"
              style={{ stroke: light }}
              opacity={0.9 - r / 120}
            />
          ))}
          <circle
            cx="24"
            cy="128"
            r="16"
            style={{ fill: dark }}
            opacity={0.5}
          />
        </>
      );
    case "health":
      return (
        <>
          <path
            d="M-10 98 H44 L58 66 L78 124 L94 84 L106 98 H170"
            fill="none"
            strokeWidth="9"
            strokeLinejoin="round"
            strokeLinecap="round"
            style={{ stroke: light }}
          />
          <circle
            cx="132"
            cy="30"
            r="24"
            style={{ fill: dark }}
            opacity={0.45}
          />
        </>
      );
    case "keyboard":
      return (
        <>
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3, 4].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={70 + col * 20}
                y={14 + row * 20}
                width="14"
                height="14"
                rx="3"
                style={{ fill: (row + col) % 3 === 0 ? dark : light }}
                opacity={0.8}
              />
            )),
          )}
        </>
      );
  }
}

export function PathCover({
  path,
  shape = "square",
  className = "",
  showTitle = true,
}: {
  path: CareerPath;
  shape?: "square" | "wide";
  className?: string;
  showTitle?: boolean;
}) {
  const wide = shape === "wide";
  return (
    <div
      className={`relative w-full overflow-hidden ${wide ? "aspect-[16/10] rounded-[18px]" : "aspect-square rounded-[20px]"} ${className}`}
      style={{ background: path.banner }}
    >
      <svg
        viewBox="0 0 160 160"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <CoverShapes path={path} />
      </svg>
      <div className="absolute left-3 top-3 z-10 opacity-90">
        <Icon name={path.icon} size={wide ? "h-8 w-8" : "h-9 w-9"} />
      </div>
      {showTitle && (
        <div className="absolute inset-x-3 bottom-2.5 z-10" aria-hidden="true">
          <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-[#14151a] opacity-70">
            {path.group === "core" ? "Core path" : "Hidden gem"}
          </span>
          <span className="block font-heading text-[14px] leading-[1.1] text-[#14151a]" style={{ fontStretch: "105%" }}>
            {path.shortName}
          </span>
        </div>
      )}
    </div>
  );
}

/* Kept for pages that still use the older banner name. */
export function PathBanner({
  path,
  square = false,
}: {
  path: CareerPath;
  square?: boolean;
}) {
  return (
    <PathCover
      path={path}
      shape={square ? "square" : "wide"}
      showTitle={false}
    />
  );
}
