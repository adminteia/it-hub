export interface GradeCheck {
  id: string;
  label: string;
  passed: boolean;
  feedback: string;
  points: number;
}

export interface GradeResult {
  score: number;
  maxScore: number;
  checks: GradeCheck[];
}

const ACTION_VERBS = [
  "administered", "automated", "built", "configured", "created", "debugged",
  "deployed", "designed", "developed", "diagnosed", "documented", "fixed",
  "implemented", "improved", "installed", "maintained", "managed", "migrated",
  "monitored", "optimized", "reduced", "repaired", "resolved", "streamlined",
  "supported", "troubleshot", "upgraded",
];

const IT_KEYWORDS = [
  "comptia", "a+", "network+", "security+", "ccna", "ccnp", "linux",
  "windows server", "active directory", "azure", "aws", "help desk",
  "service desk", "troubleshoot", "ticketing", "itil", "powershell",
  "python", "sql", "vmware", "virtualization", "firewall", "dns", "dhcp",
  "tcp/ip", "vpn", "cybersecurity", "cloud",
];

const WEAK_PHRASES = [
  "responsible for", "duties included", "references available upon request",
  "objective:", "hard worker", "team player", "detail oriented",
];

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function countBullets(text: string): number {
  return text
    .split("\n")
    .filter((line) => /^\s*[-•*]/.test(line)).length;
}

export function gradeResume(text: string): GradeResult {
  const lower = text.toLowerCase();
  const wordCount = countWords(text);
  const bulletCount = countBullets(text);
  const checks: GradeCheck[] = [];

  // Length
  const lengthOk = wordCount >= 250 && wordCount <= 900;
  checks.push({
    id: "length",
    label: "Resume length",
    passed: lengthOk,
    points: lengthOk ? 15 : wordCount < 250 ? 5 : 8,
    feedback: lengthOk
      ? `Good length at ${wordCount} words (roughly one page).`
      : wordCount < 250
        ? `Only ${wordCount} words — this likely reads as too thin. Add specifics about projects, tools, and results.`
        : `${wordCount} words is long — for entry-level, aim for one page (roughly 300-600 words).`,
  });

  // Contact info
  const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(text);
  const hasPhone = /(\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4})/.test(text);
  const contactOk = hasEmail && hasPhone;
  checks.push({
    id: "contact",
    label: "Contact information",
    passed: contactOk,
    points: contactOk ? 10 : hasEmail || hasPhone ? 5 : 0,
    feedback: contactOk
      ? "Email and phone number both found."
      : `Missing ${!hasEmail ? "an email address" : ""}${!hasEmail && !hasPhone ? " and " : ""}${!hasPhone ? "a phone number" : ""} near the top of the resume.`,
  });

  // Action verbs
  const verbHits = ACTION_VERBS.filter((v) => lower.includes(v));
  const verbsOk = verbHits.length >= 5;
  checks.push({
    id: "verbs",
    label: "Strong action verbs",
    passed: verbsOk,
    points: Math.min(15, verbHits.length * 2),
    feedback: verbsOk
      ? `Found ${verbHits.length} strong action verbs (e.g., ${verbHits.slice(0, 5).join(", ")}).`
      : `Only found ${verbHits.length} strong action verbs. Start bullets with words like configured, deployed, resolved, or automated instead of "worked on" or "helped with".`,
  });

  // Quantified results
  const numberMatches = text.match(/\d+(\.\d+)?%|\$\d+|\b\d{2,}\b/g) || [];
  const quantOk = numberMatches.length >= 2;
  checks.push({
    id: "quantified",
    label: "Quantified results",
    passed: quantOk,
    points: quantOk ? 15 : numberMatches.length === 1 ? 7 : 0,
    feedback: quantOk
      ? `Found ${numberMatches.length} numbers/metrics — good, quantified impact stands out.`
      : "Add numbers where you can: tickets resolved per day, number of devices supported, uptime percentage, users supported, time saved.",
  });

  // IT keywords
  const keywordHits = IT_KEYWORDS.filter((k) => lower.includes(k));
  const keywordsOk = keywordHits.length >= 4;
  checks.push({
    id: "keywords",
    label: "Relevant IT keywords",
    passed: keywordsOk,
    points: Math.min(15, keywordHits.length * 2),
    feedback: keywordsOk
      ? `Found ${keywordHits.length} relevant keywords (e.g., ${keywordHits.slice(0, 5).join(", ")}). This helps with ATS keyword matching.`
      : `Only found ${keywordHits.length} IT-specific keywords. Make sure certs (CompTIA A+, Network+, Security+, CCNA), tools, and technologies you've used are explicitly named.`,
  });

  // Weak phrases
  const weakHits = WEAK_PHRASES.filter((p) => lower.includes(p));
  const weakOk = weakHits.length === 0;
  checks.push({
    id: "weak-phrases",
    label: "No outdated/weak phrases",
    passed: weakOk,
    points: weakOk ? 10 : Math.max(0, 10 - weakHits.length * 3),
    feedback: weakOk
      ? "No outdated filler phrases found."
      : `Found weak or outdated phrasing: "${weakHits.join('", "')}". Cut these and replace with specific accomplishments.`,
  });

  // Bullet structure
  const bulletsOk = bulletCount >= 6;
  checks.push({
    id: "bullets",
    label: "Bullet point structure",
    passed: bulletsOk,
    points: bulletsOk ? 10 : bulletCount >= 3 ? 5 : 0,
    feedback: bulletsOk
      ? `${bulletCount} bullet points detected — easy for a recruiter to scan.`
      : `Only ${bulletCount} bullet points detected. Use "-" or "•" at the start of lines so experience is scannable instead of paragraphs.`,
  });

  // Education/certs section
  const hasEducationSection = /education|certification|coursework/i.test(text);
  checks.push({
    id: "education",
    label: "Education / certifications section",
    passed: hasEducationSection,
    points: hasEducationSection ? 10 : 0,
    feedback: hasEducationSection
      ? "Education or certifications section found."
      : "No clear education or certifications section detected — entry-level resumes should call this out explicitly, even in progress.",
  });

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const maxScore = 100;

  return { score: Math.min(score, maxScore), maxScore, checks };
}
