export const PATH_SLUGS = [
  "help-desk",
  "networking",
  "cloud",
  "cybersecurity",
  "medical-billing-and-coding",
  "data-center-tech",
  "telecom-and-voip",
  "health-it",
  "data-entry",
] as const;

export type PathSlug = (typeof PATH_SLUGS)[number];

export type PathGroup = "core" | "hidden-gem";

export interface CareerPath {
  slug: PathSlug;
  name: string;
  shortName: string;
  tagline: string;
  group: PathGroup;
  banner: string;
  icon:
    | "headset"
    | "network"
    | "cloud"
    | "shield"
    | "medical"
    | "server"
    | "phone"
    | "health"
    | "keyboard";
  summary: string;
  firstJob: string;
  gemBadge?: string;
  whoFor?: string;
}

export const PATHS: CareerPath[] = [
  {
    slug: "help-desk",
    name: "Help Desk",
    shortName: "Help Desk",
    tagline: "Most common first job",
    group: "core",
    banner: "#f5b942",
    icon: "headset",
    summary:
      "Support people when laptops, accounts, printers, and apps get in the way of their work. This is the most common first IT job for career changers.",
    firstJob: "Help desk technician or IT support specialist",
  },
  {
    slug: "networking",
    name: "Networking",
    shortName: "Networking",
    tagline: "How things connect",
    group: "core",
    banner: "#5b8def",
    icon: "network",
    summary:
      "Keep devices talking to each other. Junior networking work starts with Wi-Fi, cabling, IP addresses, and tickets that say “the internet is down.”",
    firstJob: "NOC technician or junior network technician",
  },
  {
    slug: "cloud",
    name: "Cloud",
    shortName: "Cloud",
    tagline: "Run apps online",
    group: "core",
    banner: "#b7a6f5",
    icon: "cloud",
    summary:
      "Help teams run apps, files, and accounts in AWS, Azure, or Google Cloud instead of a closet full of servers.",
    firstJob: "Cloud support associate or junior cloud operations tech",
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    shortName: "Cybersecurity",
    tagline: "Keep systems safe",
    group: "core",
    banner: "#3ddec0",
    icon: "shield",
    summary:
      "Reduce the chance that accounts, devices, and data get misused. Most people start with IT foundations, then move into security operations.",
    firstJob: "SOC analyst trainee or security-minded support tech",
  },
  {
    slug: "medical-billing-and-coding",
    name: "Medical Billing and Coding",
    shortName: "Medical Billing and Coding",
    tagline: "Turn care into clean claims",
    group: "hidden-gem",
    banner: "#ff8fb3",
    icon: "medical",
    summary:
      "Translate visits, diagnoses, and procedures into codes and claims. Healthcare experience transfers well, and many roles can start remote.",
    firstJob: "Medical billing specialist or coding apprentice",
    gemBadge: "Remote-friendly",
    whoFor: "Clinic, billing, or careful records work",
  },
  {
    slug: "data-center-tech",
    name: "Data Center Tech",
    shortName: "Data Center Tech",
    tagline: "Keep the building online",
    group: "hidden-gem",
    banner: "#f5c542",
    icon: "server",
    summary:
      "Rack servers, swap hardware, watch power and cooling, and follow tickets inside the buildings that run cloud and company systems.",
    firstJob: "Data center technician",
    gemBadge: "Hands-on · No coding",
    whoFor: "Warehouse, trades, military, or clinic process work",
  },
  {
    slug: "telecom-and-voip",
    name: "Telecom and VoIP",
    shortName: "Telecom and VoIP",
    tagline: "Phones, circuits, and voice",
    group: "hidden-gem",
    banner: "#5ec8f0",
    icon: "phone",
    summary:
      "Install and support business phones, SIP trunks, and circuits. Customer-facing troubleshooting from retail or field work transfers cleanly.",
    firstJob: "VoIP support technician or telecom field tech",
    gemBadge: "Low competition",
    whoFor: "Retail, field service, or dispatch troubleshooting",
  },
  {
    slug: "health-it",
    name: "Health IT",
    shortName: "Health IT",
    tagline: "Tech for clinics and hospitals",
    group: "hidden-gem",
    banner: "#7bd389",
    icon: "health",
    summary:
      "Support electronic health records, clinic devices, and privacy rules. Clinical or front-desk healthcare experience is a real advantage.",
    firstJob: "Health IT support specialist or EHR support analyst",
    gemBadge: "Healthcare bridge",
    whoFor: "Clinical or front-desk healthcare experience",
  },
  {
    slug: "data-entry",
    name: "Data Entry",
    shortName: "Data Entry",
    tagline: "Accurate records, steady work",
    group: "hidden-gem",
    banner: "#ff9a62",
    icon: "keyboard",
    summary:
      "Enter, clean, and check records with speed and accuracy. It is a practical on-ramp if you want paid computer work while you study a longer IT path.",
    firstJob: "Data entry clerk or records specialist",
    gemBadge: "Fast paid on-ramp",
    whoFor: "Admin, retail, or anyone who wants paid computer work",
  },
];

export const CORE_PATHS = PATHS.filter((path) => path.group === "core");
export const HIDDEN_GEM_PATHS = PATHS.filter(
  (path) => path.group === "hidden-gem",
);

export function isPathSlug(value: string): value is PathSlug {
  return (PATH_SLUGS as readonly string[]).includes(value);
}

export function getPathBySlug(slug: string): CareerPath | undefined {
  return PATHS.find((path) => path.slug === slug);
}

export function payAmountFromRange(payRange: string): string {
  const match = payRange.match(/\$[\d,]+–\$[\d,]+/);
  return match?.[0] ?? payRange;
}
