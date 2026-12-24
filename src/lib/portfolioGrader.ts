import {
  isValidEmail,
  looksLikePlaceholder,
  normalizeHttpUrl,
  type PortfolioData,
  type PortfolioProject,
} from "@/lib/portfolio";

export type GradeLetter = "A" | "B" | "C" | "D" | "F";
export type FixPriority = "high" | "medium" | "low";

export interface PortfolioCategoryScore {
  id: string;
  label: string;
  score: number;
  maxScore: number;
  summary: string;
}

export interface PortfolioFix {
  id: string;
  priority: FixPriority;
  category: string;
  title: string;
  detail: string;
}

export interface PortfolioCheck {
  id: string;
  category: string;
  label: string;
  passed: boolean;
  points: number;
  maxPoints: number;
  feedback: string;
}

export interface PortfolioGradeResult {
  score: number;
  maxScore: number;
  grade: GradeLetter;
  categories: PortfolioCategoryScore[];
  checks: PortfolioCheck[];
  fixes: PortfolioFix[];
}

/**
 * Optional LLM scoring can wrap this later. The $0 MVP is fully rule-based
 * and does not require API keys.
 */
export type PortfolioGraderMode = "rules" | "llm";

const ROLE_SKILL_HINTS: { match: RegExp; skills: string[] }[] = [
  {
    match: /help\s*desk|service\s*desk|it support|desktop support|technical support/i,
    skills: ["ticketing", "windows", "active directory", "troubleshooting", "comptia", "customer"],
  },
  {
    match: /network|noc|ccna/i,
    skills: ["tcp/ip", "dns", "dhcp", "cisco", "vlan", "wireshark", "network+"],
  },
  {
    match: /cloud|aws|azure|devops/i,
    skills: ["aws", "azure", "linux", "cloud", "iam", "terraform"],
  },
  {
    match: /security|soc|cyber/i,
    skills: ["security+", "siem", "firewall", "incident", "linux", "iam"],
  },
  {
    match: /software|developer|engineer|frontend|backend|full[\s-]?stack/i,
    skills: ["javascript", "python", "git", "sql", "react", "api"],
  },
  {
    match: /data|analyst|analytics/i,
    skills: ["sql", "excel", "python", "tableau", "power bi", "spreadsheet"],
  },
];

const ACTION_WORDS = [
  "built",
  "configured",
  "created",
  "deployed",
  "designed",
  "documented",
  "implemented",
  "improved",
  "migrated",
  "reduced",
  "resolved",
  "supported",
  "automated",
  "troubleshot",
];

function letterGrade(score: number): GradeLetter {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function filledProjects(projects: PortfolioProject[]): PortfolioProject[] {
  return projects.filter(
    (project) =>
      project.title.trim() ||
      project.summary.trim() ||
      project.techStack.trim() ||
      project.impact.trim() ||
      project.url.trim(),
  );
}

function completeProject(project: PortfolioProject): boolean {
  return Boolean(
    project.title.trim() &&
      project.summary.trim() &&
      project.techStack.trim() &&
      project.impact.trim(),
  );
}

function hasNumber(text: string): boolean {
  return /\d+(\.\d+)?%|\$\d+|\b\d{2,}\b|\b\d+\+/.test(text);
}

function combinedText(data: PortfolioData): string {
  return [
    data.headline,
    data.bio,
    data.previousIndustry,
    data.previousRole,
    data.targetRole,
    data.transferableSkills.join(" "),
    data.techSkills.join(" "),
    data.certifications.join(" "),
    ...data.projects.flatMap((project) => [
      project.title,
      project.summary,
      project.techStack,
      project.impact,
    ]),
  ]
    .join(" ")
    .toLowerCase();
}

function addCheck(
  checks: PortfolioCheck[],
  check: PortfolioCheck,
): void {
  checks.push(check);
}

function categoryFromChecks(
  id: string,
  label: string,
  checks: PortfolioCheck[],
  passingSummary: string,
  failingSummary: string,
): PortfolioCategoryScore {
  const relevant = checks.filter((check) => check.category === id);
  const scored = relevant.filter((check) => check.maxPoints > 0);
  const score = scored.reduce((sum, check) => sum + check.points, 0);
  const maxScore = scored.reduce((sum, check) => sum + check.maxPoints, 0);
  const passed = scored.every((check) => check.passed);
  return {
    id,
    label,
    score,
    maxScore,
    summary: passed ? passingSummary : failingSummary,
  };
}

export function gradePortfolio(data: PortfolioData): PortfolioGradeResult {
  const checks: PortfolioCheck[] = [];
  const startedProjects = filledProjects(data.projects);
  const completeProjects = startedProjects.filter(completeProject);
  const text = combinedText(data);
  const bioWords = wordCount(data.bio);
  const target = data.targetRole.trim();
  const previous = [data.previousRole, data.previousIndustry]
    .map((value) => value.trim())
    .filter(Boolean)
    .join(" ");

  const hasPrevious = Boolean(data.previousIndustry.trim() && data.previousRole.trim());
  addCheck(checks, {
    id: "previous-path",
    category: "positioning",
    label: "Previous industry and role",
    passed: hasPrevious,
    points: hasPrevious ? 4 : data.previousIndustry.trim() || data.previousRole.trim() ? 2 : 0,
    maxPoints: 4,
    feedback: hasPrevious
      ? `You named ${previous}, which helps a hiring manager see the jump you are making.`
      : "Name both the industry and the role you are coming from so reviewers understand your starting point.",
  });

  const hasTarget = Boolean(target);
  addCheck(checks, {
    id: "target-role",
    category: "positioning",
    label: "Target tech role",
    passed: hasTarget,
    points: hasTarget ? 4 : 0,
    maxPoints: 4,
    feedback: hasTarget
      ? `Target role is set to ${target}.`
      : "Pick one first-job target, such as IT Support Specialist or Junior Network Technician, and write the whole portfolio toward it.",
  });

  const headline = data.headline.trim();
  const headlineHasTarget =
    Boolean(headline) &&
    Boolean(target) &&
    headline.toLowerCase().includes(target.toLowerCase().split(/\s+/)[0] ?? "");
  const headlineHasTransition =
    /career changer|transition|moving into|from .+ to|former /i.test(headline);
  const headlineOk = headline.length >= 12 && (headlineHasTarget || headlineHasTransition);
  addCheck(checks, {
    id: "headline",
    category: "positioning",
    label: "Headline that sells the transition",
    passed: headlineOk,
    points: headlineOk ? 4 : headline ? 2 : 0,
    maxPoints: 4,
    feedback: headlineOk
      ? "Your headline names the move into tech instead of sounding like a generic resume title."
      : "Write a headline that names the target role and the jump, for example: “Former teacher moving into IT support.”",
  });

  const bioMentionsPast =
    Boolean(data.bio.trim()) &&
    ((data.previousIndustry &&
      data.bio.toLowerCase().includes(data.previousIndustry.toLowerCase())) ||
      (data.previousRole &&
        data.bio.toLowerCase().includes(data.previousRole.toLowerCase())) ||
      /before|previously|coming from|years in|background in/i.test(data.bio));
  const bioMentionsTarget =
    Boolean(target) && data.bio.toLowerCase().includes(target.toLowerCase().split(/\s+/)[0] ?? "");
  const bioBridge = bioMentionsPast && (bioMentionsTarget || /support|troubleshoot|customer|process|document/i.test(data.bio));
  addCheck(checks, {
    id: "bio-bridge",
    category: "positioning",
    label: "Bio that translates past work",
    passed: bioBridge,
    points: bioBridge ? 4 : data.bio.trim() ? 2 : 0,
    maxPoints: 4,
    feedback: bioBridge
      ? "Your bio connects earlier work to the tech role you want."
      : "Use 3–5 sentences to say where you come from, which habits transfer, and which first tech role you are ready for.",
  });

  const transferableOk = data.transferableSkills.length >= 3;
  addCheck(checks, {
    id: "transferable-skills",
    category: "positioning",
    label: "Transferable skills",
    passed: transferableOk,
    points: Math.min(4, data.transferableSkills.length),
    maxPoints: 4,
    feedback: transferableOk
      ? `Listed ${data.transferableSkills.length} transferable skills.`
      : "Add at least three transferable skills hiring managers already trust, such as ticket-style communication, documentation, de-escalation, or process following.",
  });

  const hasOneProject = completeProjects.length >= 1;
  addCheck(checks, {
    id: "one-project",
    category: "projects",
    label: "At least one complete project",
    passed: hasOneProject,
    points: hasOneProject ? 6 : startedProjects.length > 0 ? 2 : 0,
    maxPoints: 6,
    feedback: hasOneProject
      ? "You have at least one project with a title, summary, stack, and impact."
      : "Add one finished project with a title, what you built, the tools you used, and the result. A home lab, class project, or volunteer setup all count.",
  });

  const twoProjects = completeProjects.length >= 2;
  addCheck(checks, {
    id: "two-projects",
    category: "projects",
    label: "Two or more projects",
    passed: twoProjects,
    points: twoProjects ? 5 : completeProjects.length === 1 ? 2 : 0,
    maxPoints: 5,
    feedback: twoProjects
      ? `${completeProjects.length} complete projects give reviewers more than one proof point.`
      : "A second small project makes a first-job portfolio look practiced rather than accidental.",
  });

  const stacksOk =
    completeProjects.length > 0 &&
    completeProjects.every((project) => project.techStack.trim().length >= 3);
  addCheck(checks, {
    id: "project-stack",
    category: "projects",
    label: "Tech stack on each project",
    passed: stacksOk,
    points: stacksOk ? 4 : completeProjects.length > 0 ? 2 : 0,
    maxPoints: 4,
    feedback: stacksOk
      ? "Each complete project names the tools or technologies used."
      : "List the actual tools on every project: Windows, Linux, Wireshark, GitHub, SQL, AWS, and so on.",
  });

  const impactOk =
    completeProjects.length > 0 &&
    completeProjects.every((project) => wordCount(project.impact) >= 8);
  addCheck(checks, {
    id: "project-impact",
    category: "projects",
    label: "Impact written as a result",
    passed: impactOk,
    points: impactOk ? 5 : completeProjects.some((project) => project.impact.trim()) ? 2 : 0,
    maxPoints: 5,
    feedback: impactOk
      ? "Project impact statements explain what changed, not just what you clicked."
      : "For each project, write the result: who it helped, what broke less often, or what you can now do without notes.",
  });

  const quantified = completeProjects.some((project) => hasNumber(project.impact) || hasNumber(project.summary));
  addCheck(checks, {
    id: "quantified-impact",
    category: "projects",
    label: "Quantified project result",
    passed: quantified,
    points: quantified ? 3 : 0,
    maxPoints: 3,
    feedback: quantified
      ? "At least one project uses a number, which makes the result easier to trust."
      : "Add a number where you can: users helped, tickets closed, devices set up, hours saved, or quiz score.",
  });

  const projectLinks = completeProjects.filter((project) => Boolean(normalizeHttpUrl(project.url)));
  const linksOk = completeProjects.length > 0 && projectLinks.length === completeProjects.length;
  addCheck(checks, {
    id: "project-links",
    category: "projects",
    label: "Live or repo link on each project",
    passed: linksOk,
    points: linksOk ? 2 : projectLinks.length > 0 ? 1 : 0,
    maxPoints: 2,
    feedback: linksOk
      ? "Each complete project has a live or repository URL."
      : "Add a GitHub repo, lab write-up, or live demo link so a reviewer can open the work.",
  });

  const techCount = data.techSkills.length;
  const techOk = techCount >= 4;
  addCheck(checks, {
    id: "tech-skills",
    category: "skills",
    label: "Named tech skills",
    passed: techOk,
    points: Math.min(8, techCount * 2),
    maxPoints: 8,
    feedback: techOk
      ? `Listed ${techCount} tech skills.`
      : "Name at least four tools you can actually use, even at a beginner level. Vague labels like “computers” do not help.",
  });

  const certsOk = data.certifications.length >= 1;
  addCheck(checks, {
    id: "certifications",
    category: "skills",
    label: "Certifications or in-progress study",
    passed: certsOk,
    points: data.certifications.length >= 2 ? 6 : certsOk ? 4 : 0,
    maxPoints: 6,
    feedback: certsOk
      ? `Listed ${data.certifications.length} certification${data.certifications.length === 1 ? "" : "s"}.`
      : "List earned certs or in-progress study, such as Google IT Support, CompTIA A+, or AWS Cloud Practitioner.",
  });

  const hint = ROLE_SKILL_HINTS.find((entry) => entry.match.test(target));
  const skillHits = hint
    ? hint.skills.filter((skill) => text.includes(skill))
    : data.techSkills.filter((skill) => skill.length >= 3);
  const skillsMatch = Boolean(target) && (hint ? skillHits.length >= 2 : data.techSkills.length >= 4);
  addCheck(checks, {
    id: "role-skill-match",
    category: "skills",
    label: "Skills that match the target role",
    passed: skillsMatch,
    points: skillsMatch ? 6 : skillHits.length > 0 ? 3 : 0,
    maxPoints: 6,
    feedback: skillsMatch
      ? "Your listed skills line up with the first-job role you named."
      : hint
        ? `For ${target}, call out tools reviewers expect, such as ${hint.skills.slice(0, 4).join(", ")}.`
        : "Match the skills list to the target role so the portfolio does not look like a generic dump of every tool you have heard of.",
  });

  const emailOk = isValidEmail(data.email.trim().toLowerCase());
  addCheck(checks, {
    id: "email",
    category: "credibility",
    label: "Contact email",
    passed: emailOk,
    points: emailOk ? 6 : 0,
    maxPoints: 6,
    feedback: emailOk
      ? "A contact email is present."
      : "Add a professional email address so a recruiter can reply without hunting for it.",
  });

  const githubOk = Boolean(normalizeHttpUrl(data.github));
  addCheck(checks, {
    id: "github",
    category: "credibility",
    label: "GitHub profile",
    passed: githubOk,
    points: githubOk ? 5 : 0,
    maxPoints: 5,
    feedback: githubOk
      ? "GitHub link is present."
      : "Add a GitHub URL, even if the repos are small labs. First-job reviewers look for proof you can show work.",
  });

  const linkedinOk = Boolean(normalizeHttpUrl(data.linkedin));
  addCheck(checks, {
    id: "linkedin",
    category: "credibility",
    label: "LinkedIn profile",
    passed: linkedinOk,
    points: linkedinOk ? 5 : 0,
    maxPoints: 5,
    feedback: linkedinOk
      ? "LinkedIn link is present."
      : "Add a LinkedIn URL so the portfolio, resume, and profile tell the same career-change story.",
  });

  const anyPublicLink = githubOk || linkedinOk || projectLinks.length > 0;
  addCheck(checks, {
    id: "public-proof",
    category: "credibility",
    label: "At least one public proof link",
    passed: anyPublicLink,
    points: anyPublicLink ? 4 : 0,
    maxPoints: 4,
    feedback: anyPublicLink
      ? "Reviewers can open at least one public link from this portfolio."
      : "Include GitHub, LinkedIn, or a project URL. A portfolio with no links is hard to verify.",
  });

  const nameOk = data.fullName.trim().length >= 2;
  addCheck(checks, {
    id: "full-name",
    category: "clarity",
    label: "Full name",
    passed: nameOk,
    points: nameOk ? 3 : 0,
    maxPoints: 3,
    feedback: nameOk
      ? "Your name is on the portfolio."
      : "Add the name you want on applications.",
  });

  const headlineLengthOk = headline.length >= 12 && headline.length <= 110;
  addCheck(checks, {
    id: "headline-length",
    category: "clarity",
    label: "Headline length",
    passed: headlineLengthOk,
    points: headlineLengthOk ? 3 : headline ? 1 : 0,
    maxPoints: 3,
    feedback: headlineLengthOk
      ? "Headline length is easy to scan."
      : "Keep the headline to one clear line, roughly 12–110 characters.",
  });

  const bioLengthOk = bioWords >= 40 && bioWords <= 180;
  addCheck(checks, {
    id: "bio-length",
    category: "clarity",
    label: "Bio length",
    passed: bioLengthOk,
    points: bioLengthOk ? 4 : bioWords >= 20 ? 2 : 0,
    maxPoints: 4,
    feedback: bioLengthOk
      ? `Bio is ${bioWords} words — enough context without a memoir.`
      : bioWords < 40
        ? `Bio is only ${bioWords} words. Aim for about 40–180 words so a hiring manager can understand the jump.`
        : `Bio is ${bioWords} words. Tighten it so the target role and transferable strengths stay obvious.`,
  });

  const placeholderHit = [
    data.fullName,
    data.headline,
    data.bio,
    ...data.projects.flatMap((project) => [project.title, project.summary, project.impact]),
  ].some((value) => looksLikePlaceholder(value));
  addCheck(checks, {
    id: "no-placeholders",
    category: "clarity",
    label: "No placeholder text",
    passed: !placeholderHit,
    points: placeholderHit ? 0 : 2,
    maxPoints: 2,
    feedback: placeholderHit
      ? "Placeholder text is still in the portfolio. Replace it with your real name, projects, and results."
      : "No obvious placeholder text found.",
  });

  const unfinished = startedProjects.filter((project) => !completeProject(project));
  const projectsClean = startedProjects.length > 0 && unfinished.length === 0;
  addCheck(checks, {
    id: "projects-complete",
    category: "clarity",
    label: "Started projects are complete",
    passed: projectsClean,
    points: projectsClean ? 3 : startedProjects.length > 0 ? 1 : 0,
    maxPoints: 3,
    feedback: projectsClean
      ? "Every started project has a title, summary, stack, and impact."
      : "Finish or remove half-filled project cards so the page does not look abandoned.",
  });

  const actionHits = ACTION_WORDS.filter((word) => text.includes(word));
  if (actionHits.length < 2 && completeProjects.length > 0) {
    addCheck(checks, {
      id: "action-language",
      category: "projects",
      label: "Action language in project write-ups",
      passed: false,
      points: 0,
      maxPoints: 0,
      feedback:
        "Start project sentences with verbs like configured, documented, resolved, or deployed so the work sounds owned.",
    });
  }

  const categories = [
    categoryFromChecks(
      "positioning",
      "Career-Changer Positioning",
      checks,
      "The portfolio explains the jump from your last industry into a specific first tech role.",
      "Make the career change obvious: where you came from, where you are going, and which habits transfer.",
    ),
    categoryFromChecks(
      "projects",
      "Projects & Impact",
      checks,
      "Projects show tools, outcomes, and proof a reviewer can open.",
      "Add complete projects with stacks, results, and links. Labs and volunteer work count.",
    ),
    categoryFromChecks(
      "skills",
      "Skills & Certifications",
      checks,
      "Skills and certs match a first tech job rather than a generic interest list.",
      "Name beginner-ready tools and any certs or study in progress.",
    ),
    categoryFromChecks(
      "credibility",
      "Credibility & Contact Links",
      checks,
      "A reviewer can contact you and open public proof.",
      "Add email plus GitHub and LinkedIn so the portfolio can be checked.",
    ),
    categoryFromChecks(
      "clarity",
      "Clarity & Completeness",
      checks,
      "The page is complete enough to send with an application.",
      "Fill the missing basics: name, headline, bio length, and finished project cards.",
    ),
  ];

  const score = Math.max(
    0,
    Math.min(
      100,
      categories.reduce((sum, category) => sum + category.score, 0),
    ),
  );

  const fixes: PortfolioFix[] = checks
    .filter((check) => !check.passed)
    .sort((a, b) => b.maxPoints - a.maxPoints || a.label.localeCompare(b.label))
    .map((check) => ({
      id: check.id,
      priority: check.maxPoints >= 5 ? "high" : check.maxPoints >= 3 ? "medium" : "low",
      category: categories.find((category) => category.id === check.category)?.label ?? check.category,
      title: check.label,
      detail: check.feedback,
    }));

  return {
    score,
    maxScore: 100,
    grade: letterGrade(score),
    categories,
    checks,
    fixes,
  };
}

export async function gradePortfolioAsync(
  data: PortfolioData,
  options?: { mode?: PortfolioGraderMode },
): Promise<PortfolioGradeResult> {
  void options;
  return gradePortfolio(data);
}
