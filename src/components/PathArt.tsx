import type { CareerPath } from "@/data/paths";

function BannerWave({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 160 72"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <rect width="160" height="72" fill={color} />
      <path
        d="M0 48c28-18 52-8 80 0s52 18 80 0v24H0Z"
        fill="rgba(255,255,255,0.22)"
      />
    </svg>
  );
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
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <path d="M10 26v-4a14 14 0 0 1 28 0v4" {...common} />
          <rect x="7" y="24" width="8" height="12" rx="3" {...common} />
          <rect x="33" y="24" width="8" height="12" rx="3" {...common} />
          <path d="M33 36c0 4-4 6-9 6" {...common} />
        </svg>
      );
    case "network":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <circle cx="24" cy="12" r="4" {...common} />
          <circle cx="12" cy="34" r="4" {...common} />
          <circle cx="36" cy="34" r="4" {...common} />
          <path d="M24 16v8M24 24 14 31M24 24l10 7" {...common} />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <path
            d="M16 34h18a8 8 0 0 0 0-16 11 11 0 0 0-21-2A7 7 0 0 0 16 34Z"
            {...common}
          />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <path d="M24 8 38 14v10c0 9-6 14-14 16-8-2-14-7-14-16V14Z" {...common} />
          <path d="m18 24 4 4 8-8" {...common} />
        </svg>
      );
    case "medical":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <rect x="12" y="8" width="24" height="32" rx="4" {...common} />
          <path d="M24 16v16M16 24h16" {...common} />
        </svg>
      );
    case "server":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <rect x="10" y="10" width="28" height="10" rx="2" {...common} />
          <rect x="10" y="24" width="28" height="10" rx="2" {...common} />
          <path d="M16 15h.01M16 29h.01M22 15h8M22 29h8" {...common} />
        </svg>
      );
    case "phone":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <path
            d="M16 10h6l2 8-4 2a18 18 0 0 0 8 8l2-4 8 2v6c0 2-2 4-4 4C20 36 12 28 12 14c0-2 2-4 4-4Z"
            {...common}
          />
        </svg>
      );
    case "health":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <path d="M24 38s-12-7-12-16a7 7 0 0 1 12-4 7 7 0 0 1 12 4c0 9-12 16-12 16Z" {...common} />
        </svg>
      );
    case "keyboard":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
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
      className={`relative w-full overflow-hidden ${
        square ? "aspect-square rounded-[22px]" : "h-[72px] rounded-[18px]"
      }`}
    >
      <BannerWave color={path.banner} />
      <div className="relative z-10 flex h-full items-center justify-center">
        <Icon name={path.icon} />
      </div>
    </div>
  );
}
