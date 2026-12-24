export const PORTFOLIO_THEMES = ["nxthop", "minimal", "studio"] as const;

export type PortfolioTheme = (typeof PORTFOLIO_THEMES)[number];

export const PORTFOLIO_THEME_LABELS: Record<PortfolioTheme, string> = {
  nxthop: "nxthop cream",
  minimal: "Minimal tech",
  studio: "Studio contrast",
};

export interface PortfolioProject {
  title: string;
  summary: string;
  techStack: string;
  impact: string;
  url: string;
}

export interface PortfolioData {
  fullName: string;
  previousIndustry: string;
  previousRole: string;
  targetRole: string;
  headline: string;
  bio: string;
  transferableSkills: string[];
  techSkills: string[];
  certifications: string[];
  projects: PortfolioProject[];
  email: string;
  github: string;
  linkedin: string;
  theme: PortfolioTheme;
}

export const PORTFOLIO_LIMITS = {
  fullName: 80,
  previousIndustry: 80,
  previousRole: 80,
  targetRole: 80,
  headline: 140,
  bio: 2000,
  skill: 60,
  skillsCount: 16,
  certification: 80,
  certificationsCount: 12,
  projectTitle: 80,
  projectSummary: 600,
  projectTechStack: 200,
  projectImpact: 400,
  url: 300,
  email: 254,
  projectsMin: 1,
  projectsMax: 4,
} as const;

export const SLUG_MIN_LENGTH = 3;
export const SLUG_MAX_LENGTH = 48;
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const RESERVED_SLUGS = new Set([
  "admin",
  "api",
  "lessons",
  "certifications",
  "portfolio-builder",
  "p",
  "prompts",
  "job-boards",
  "resume-grader",
  "lab-videos",
  "waitlist",
  "feedback",
  "favicon",
  "robots",
  "sitemap",
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PLACEHOLDER_PATTERN =
  /\b(lorem ipsum|todo|tbd|your name|example\.com|placeholder|asdf)\b/i;

export function emptyProject(): PortfolioProject {
  return {
    title: "",
    summary: "",
    techStack: "",
    impact: "",
    url: "",
  };
}

export function emptyPortfolio(): PortfolioData {
  return {
    fullName: "",
    previousIndustry: "",
    previousRole: "",
    targetRole: "",
    headline: "",
    bio: "",
    transferableSkills: [],
    techSkills: [],
    certifications: [],
    projects: [emptyProject()],
    email: "",
    github: "",
    linkedin: "",
    theme: "nxthop",
  };
}

export function parsePortfolioDraft(value: unknown): PortfolioData {
  const fallback = emptyPortfolio();
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return fallback;
  }

  const record = value as Record<string, unknown>;
  const projects = Array.isArray(record.projects)
    ? record.projects
        .slice(0, PORTFOLIO_LIMITS.projectsMax)
        .map((project) => {
          if (project === null || typeof project !== "object" || Array.isArray(project)) {
            return emptyProject();
          }
          const item = project as Record<string, unknown>;
          return {
            title: typeof item.title === "string" ? item.title : "",
            summary: typeof item.summary === "string" ? item.summary : "",
            techStack: typeof item.techStack === "string" ? item.techStack : "",
            impact: typeof item.impact === "string" ? item.impact : "",
            url: typeof item.url === "string" ? item.url : "",
          };
        })
    : fallback.projects;

  return {
    fullName: typeof record.fullName === "string" ? record.fullName : "",
    previousIndustry:
      typeof record.previousIndustry === "string" ? record.previousIndustry : "",
    previousRole: typeof record.previousRole === "string" ? record.previousRole : "",
    targetRole: typeof record.targetRole === "string" ? record.targetRole : "",
    headline: typeof record.headline === "string" ? record.headline : "",
    bio: typeof record.bio === "string" ? record.bio : "",
    transferableSkills: Array.isArray(record.transferableSkills)
      ? record.transferableSkills.filter((item): item is string => typeof item === "string")
      : typeof record.transferableSkills === "string"
        ? splitList(record.transferableSkills)
        : [],
    techSkills: Array.isArray(record.techSkills)
      ? record.techSkills.filter((item): item is string => typeof item === "string")
      : typeof record.techSkills === "string"
        ? splitList(record.techSkills)
        : [],
    certifications: Array.isArray(record.certifications)
      ? record.certifications.filter((item): item is string => typeof item === "string")
      : typeof record.certifications === "string"
        ? splitList(record.certifications)
        : [],
    projects: projects.length > 0 ? projects : [emptyProject()],
    email: typeof record.email === "string" ? record.email : "",
    github: typeof record.github === "string" ? record.github : "",
    linkedin: typeof record.linkedin === "string" ? record.linkedin : "",
    theme: isPortfolioTheme(record.theme) ? record.theme : "nxthop",
  };
}

export function isPortfolioTheme(value: unknown): value is PortfolioTheme {
  return (
    typeof value === "string" &&
    (PORTFOLIO_THEMES as readonly string[]).includes(value)
  );
}

export function splitList(value: string): string[] {
  return value
    .split(/[,|\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function joinList(values: string[]): string {
  return values.join(", ");
}

export function slugifyName(name: string): string {
  const slug = name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-")
    .slice(0, SLUG_MAX_LENGTH)
    .replace(/-+$/g, "");

  if (slug.length >= SLUG_MIN_LENGTH && !RESERVED_SLUGS.has(slug)) {
    return slug;
  }

  if (slug.length > 0) {
    const padded = `${slug}-portfolio`.slice(0, SLUG_MAX_LENGTH).replace(/-+$/g, "");
    if (padded.length >= SLUG_MIN_LENGTH && !RESERVED_SLUGS.has(padded)) {
      return padded;
    }
  }

  return "career-changer";
}

export function normalizeSlug(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const slug = value.trim().toLowerCase();
  if (
    slug.length < SLUG_MIN_LENGTH ||
    slug.length > SLUG_MAX_LENGTH ||
    !SLUG_PATTERN.test(slug) ||
    RESERVED_SLUGS.has(slug)
  ) {
    return null;
  }

  return slug;
}

export function slugValidationError(value: string): string | null {
  const slug = value.trim().toLowerCase();
  if (!slug) {
    return null;
  }
  if (slug.length < SLUG_MIN_LENGTH || slug.length > SLUG_MAX_LENGTH) {
    return "Slug must be 3–48 characters.";
  }
  if (!SLUG_PATTERN.test(slug)) {
    return "Use lowercase letters, numbers, and hyphens only.";
  }
  if (RESERVED_SLUGS.has(slug)) {
    return "That slug is reserved. Choose a different one.";
  }
  return null;
}

function asTrimmedString(value: unknown, max: number): string | null {
  if (typeof value !== "string") {
    return null;
  }
  const trimmed = value.trim();
  if (trimmed.length > max) {
    return null;
  }
  return trimmed;
}

function asStringList(
  value: unknown,
  itemMax: number,
  countMax: number,
): string[] | null {
  if (typeof value === "string") {
    const items = splitList(value);
    if (items.length > countMax || items.some((item) => item.length > itemMax)) {
      return null;
    }
    return items;
  }

  if (!Array.isArray(value)) {
    return null;
  }

  if (value.length > countMax) {
    return null;
  }

  const items: string[] = [];
  for (const item of value) {
    if (typeof item !== "string") {
      return null;
    }
    const trimmed = item.trim();
    if (!trimmed) {
      continue;
    }
    if (trimmed.length > itemMax) {
      return null;
    }
    items.push(trimmed);
  }
  return items;
}

export function normalizeHttpUrl(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return "";
  }
  if (trimmed.length > PORTFOLIO_LIMITS.url) {
    return null;
  }

  const withProtocol = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const url = new URL(withProtocol);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }
    if (!url.hostname.includes(".")) {
      return null;
    }
    return url.toString();
  } catch {
    return null;
  }
}

export function isValidEmail(value: string): boolean {
  return (
    value.length > 0 &&
    value.length <= PORTFOLIO_LIMITS.email &&
    EMAIL_PATTERN.test(value)
  );
}

export function looksLikePlaceholder(value: string): boolean {
  return PLACEHOLDER_PATTERN.test(value);
}

function parseProject(value: unknown): PortfolioProject | null {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }

  const record = value as Record<string, unknown>;
  const title = asTrimmedString(record.title ?? "", PORTFOLIO_LIMITS.projectTitle);
  const summary = asTrimmedString(
    record.summary ?? "",
    PORTFOLIO_LIMITS.projectSummary,
  );
  const techStack = asTrimmedString(
    record.techStack ?? "",
    PORTFOLIO_LIMITS.projectTechStack,
  );
  const impact = asTrimmedString(
    record.impact ?? "",
    PORTFOLIO_LIMITS.projectImpact,
  );
  const rawUrl = asTrimmedString(record.url ?? "", PORTFOLIO_LIMITS.url);

  if (
    title === null ||
    summary === null ||
    techStack === null ||
    impact === null ||
    rawUrl === null
  ) {
    return null;
  }

  const url = rawUrl ? normalizeHttpUrl(rawUrl) : "";
  if (url === null) {
    return null;
  }

  return { title, summary, techStack, impact, url };
}

export function parsePortfolioData(value: unknown): PortfolioData | null {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }

  const record = value as Record<string, unknown>;
  const fullName = asTrimmedString(record.fullName ?? "", PORTFOLIO_LIMITS.fullName);
  const previousIndustry = asTrimmedString(
    record.previousIndustry ?? "",
    PORTFOLIO_LIMITS.previousIndustry,
  );
  const previousRole = asTrimmedString(
    record.previousRole ?? "",
    PORTFOLIO_LIMITS.previousRole,
  );
  const targetRole = asTrimmedString(
    record.targetRole ?? "",
    PORTFOLIO_LIMITS.targetRole,
  );
  const headline = asTrimmedString(record.headline ?? "", PORTFOLIO_LIMITS.headline);
  const bio = asTrimmedString(record.bio ?? "", PORTFOLIO_LIMITS.bio);
  const transferableSkills = asStringList(
    record.transferableSkills ?? [],
    PORTFOLIO_LIMITS.skill,
    PORTFOLIO_LIMITS.skillsCount,
  );
  const techSkills = asStringList(
    record.techSkills ?? [],
    PORTFOLIO_LIMITS.skill,
    PORTFOLIO_LIMITS.skillsCount,
  );
  const certifications = asStringList(
    record.certifications ?? [],
    PORTFOLIO_LIMITS.certification,
    PORTFOLIO_LIMITS.certificationsCount,
  );
  const email = asTrimmedString(record.email ?? "", PORTFOLIO_LIMITS.email);
  const githubRaw = asTrimmedString(record.github ?? "", PORTFOLIO_LIMITS.url);
  const linkedinRaw = asTrimmedString(record.linkedin ?? "", PORTFOLIO_LIMITS.url);
  const theme = isPortfolioTheme(record.theme) ? record.theme : null;

  if (
    fullName === null ||
    previousIndustry === null ||
    previousRole === null ||
    targetRole === null ||
    headline === null ||
    bio === null ||
    transferableSkills === null ||
    techSkills === null ||
    certifications === null ||
    email === null ||
    githubRaw === null ||
    linkedinRaw === null ||
    theme === null
  ) {
    return null;
  }

  if (email && !isValidEmail(email.toLowerCase())) {
    return null;
  }

  const github = githubRaw ? normalizeHttpUrl(githubRaw) : "";
  const linkedin = linkedinRaw ? normalizeHttpUrl(linkedinRaw) : "";
  if (github === null || linkedin === null) {
    return null;
  }

  if (!Array.isArray(record.projects)) {
    return null;
  }
  if (
    record.projects.length < PORTFOLIO_LIMITS.projectsMin ||
    record.projects.length > PORTFOLIO_LIMITS.projectsMax
  ) {
    return null;
  }

  const projects: PortfolioProject[] = [];
  for (const project of record.projects) {
    const parsed = parseProject(project);
    if (!parsed) {
      return null;
    }
    projects.push(parsed);
  }

  return {
    fullName,
    previousIndustry,
    previousRole,
    targetRole,
    headline,
    bio,
    transferableSkills,
    techSkills,
    certifications,
    projects,
    email: email.toLowerCase(),
    github,
    linkedin,
    theme,
  };
}

export function parsePublishPayload(value: unknown): {
  data: PortfolioData;
  slug: string | null;
} | null {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }

  const record = value as Record<string, unknown>;
  const data = parsePortfolioData(record.data ?? record);
  if (!data || !data.fullName) {
    return null;
  }

  if (record.slug === undefined || record.slug === null || record.slug === "") {
    return { data, slug: null };
  }

  const slug = normalizeSlug(record.slug);
  if (!slug) {
    return null;
  }

  return { data, slug };
}

export type PortfolioPublishSuccess = {
  slug: string;
  url: string;
  score: number;
  grade: string;
};

export type PortfolioErrorResponse = {
  ok: false;
  error: string;
};

export function parsePortfolioPublishResponse(
  payload: unknown,
): PortfolioPublishSuccess | PortfolioErrorResponse | null {
  if (!payload || typeof payload !== "object") {
    return null;
  }
  const record = payload as Record<string, unknown>;

  if (
    typeof record.slug === "string" &&
    typeof record.url === "string" &&
    typeof record.score === "number" &&
    typeof record.grade === "string"
  ) {
    return {
      slug: record.slug,
      url: record.url,
      score: record.score,
      grade: record.grade,
    };
  }

  if (record.ok === false && typeof record.error === "string" && record.error.trim()) {
    return { ok: false, error: record.error.trim() };
  }

  return null;
}
