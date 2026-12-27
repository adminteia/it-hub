import type { PathSlug } from "@/data/paths";

export type ResourceBadge = "Free" | "Sponsored";

export interface LearnResource {
  id: string;
  name: string;
  url: string;
  note: string;
  badge: ResourceBadge;
  pathSlugs: PathSlug[] | "all";
}

export interface CertStudyGuide {
  id: string;
  name: string;
  issuer: string;
  pathSlugs: PathSlug[];
  summary: string;
  officialUrl: string;
}

export interface PracticeQuestion {
  id: string;
  pathSlug: PathSlug;
  prompt: string;
  choices: { id: string; label: string }[];
  answerId: string;
  explanation: string;
}

export const CERT_STUDY_GUIDES: CertStudyGuide[] = [
  {
    id: "comptia-a-plus",
    name: "CompTIA A+",
    issuer: "CompTIA",
    pathSlugs: ["help-desk", "data-center-tech", "health-it"],
    summary:
      "Two exams covering devices, operating systems, troubleshooting, and support process. Still the most common first support credential.",
    officialUrl: "https://www.comptia.org/en-us/certifications/a/",
  },
  {
    id: "comptia-network-plus",
    name: "CompTIA Network+",
    issuer: "CompTIA",
    pathSlugs: ["networking", "telecom-and-voip"],
    summary:
      "Addressing, wireless, troubleshooting, and documentation for people moving past basic support.",
    officialUrl: "https://www.comptia.org/en-us/certifications/network/",
  },
  {
    id: "cisco-ccst",
    name: "Cisco CCST Networking",
    issuer: "Cisco",
    pathSlugs: ["networking"],
    summary:
      "A Cisco starter credential if job posts mention Cisco gear before you are ready for CCNA.",
    officialUrl: "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/entry/ccst-networking/index.html",
  },
  {
    id: "aws-clf",
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    pathSlugs: ["cloud"],
    summary:
      "Foundational AWS services, pricing, and shared responsibility. Pair it with hands-on support skills.",
    officialUrl: "https://aws.amazon.com/certification/certified-cloud-practitioner/",
  },
  {
    id: "az-900",
    name: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    pathSlugs: ["cloud"],
    summary:
      "Cloud concepts and core Azure services, with a free Microsoft Learn path built for the exam.",
    officialUrl:
      "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/",
  },
  {
    id: "security-plus",
    name: "CompTIA Security+",
    issuer: "CompTIA",
    pathSlugs: ["cybersecurity"],
    summary:
      "A common security baseline. Study the current exam version after you have IT foundations.",
    officialUrl: "https://www.comptia.org/en-us/certifications/security/",
  },
  {
    id: "aapc-cpc",
    name: "AAPC CPC",
    issuer: "AAPC",
    pathSlugs: ["medical-billing-and-coding"],
    summary:
      "A widely known outpatient coding credential. Confirm current exam details on AAPC before you pay.",
    officialUrl: "https://www.aapc.com/certifications/cpc",
  },
  {
    id: "ahima-cca",
    name: "AHIMA CCA",
    issuer: "AHIMA",
    pathSlugs: ["medical-billing-and-coding", "health-it"],
    summary:
      "An entry coding credential focused on health information. Useful if you want hospital-side records work.",
    officialUrl: "https://www.ahima.org/certification-careers/certifications-overview/cca/",
  },
];

export const LEARN_RESOURCES: LearnResource[] = [
  {
    id: "messer-a-plus",
    name: "Professor Messer A+ course",
    url: "https://www.professormesser.com/",
    note: "Free video training for A+, Network+, and Security+.",
    badge: "Free",
    pathSlugs: ["help-desk", "networking", "cybersecurity", "data-center-tech"],
  },
  {
    id: "jeremy-it-lab",
    name: "Jeremy's IT Lab",
    url: "https://www.jeremysitlab.com/",
    note: "Free CCNA course with labs and flashcards. Strong networking foundation.",
    badge: "Free",
    pathSlugs: ["networking", "telecom-and-voip"],
  },
  {
    id: "microsoft-learn",
    name: "Microsoft Learn",
    url: "https://learn.microsoft.com/",
    note: "Free Azure and Microsoft 365 learning paths, including AZ-900.",
    badge: "Free",
    pathSlugs: ["cloud", "help-desk"],
  },
  {
    id: "aws-skill-builder",
    name: "AWS Skill Builder free courses",
    url: "https://skillbuilder.aws/",
    note: "Free foundational AWS courses, including Cloud Practitioner Essentials.",
    badge: "Free",
    pathSlugs: ["cloud"],
  },
  {
    id: "comptia-objectives",
    name: "CompTIA official exam objectives",
    url: "https://www.comptia.org/en-us/certifications/",
    note: "Official outlines for A+, Network+, and Security+. Study the current version.",
    badge: "Free",
    pathSlugs: ["help-desk", "networking", "cybersecurity"],
  },
  {
    id: "cisco-learning",
    name: "Cisco official cert pages",
    url: "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/index.html",
    note: "Official Cisco certification overviews and exam topics.",
    badge: "Free",
    pathSlugs: ["networking"],
  },
  {
    id: "aapc-resources",
    name: "AAPC official CPC overview",
    url: "https://www.aapc.com/certifications/cpc",
    note: "Official coding credential details. Use sample cases, never real charts.",
    badge: "Free",
    pathSlugs: ["medical-billing-and-coding"],
  },
  {
    id: "ahima-resources",
    name: "AHIMA CCA overview",
    url: "https://www.ahima.org/certification-careers/certifications-overview/cca/",
    note: "Official AHIMA entry coding credential page.",
    badge: "Free",
    pathSlugs: ["medical-billing-and-coding", "health-it"],
  },
  {
    id: "google-it-support",
    name: "Google IT Support Certificate overview",
    url: "https://grow.google/certificates/it-support/",
    note: "Official program page for a guided beginner support course.",
    badge: "Free",
    pathSlugs: ["help-desk"],
  },
  {
    id: "boson",
    name: "Boson practice exams",
    url: "https://www.boson.com/",
    note: "Paid practice exams for CompTIA, Cisco, and other IT tests.",
    badge: "Sponsored",
    pathSlugs: ["help-desk", "networking", "cybersecurity"],
  },
  {
    id: "cbt-nuggets",
    name: "CBT Nuggets",
    url: "https://www.cbtnuggets.com/",
    note: "Paid video training library for IT certifications and skills.",
    badge: "Sponsored",
    pathSlugs: ["help-desk", "networking", "cloud", "cybersecurity"],
  },
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: "hd-q1",
    pathSlug: "help-desk",
    prompt: "A user says “the internet is down.” What should you ask first?",
    choices: [
      { id: "a", label: "Whether it is just their device or everyone nearby" },
      { id: "b", label: "Which brand of firewall the company bought" },
      { id: "c", label: "If they can rewrite the DNS zone file" },
    ],
    answerId: "a",
    explanation:
      "Scope first. One device is a different ticket from a whole office. Then you check the simple causes.",
  },
  {
    id: "net-q1",
    pathSlug: "networking",
    prompt: "Which value tells a laptop where to send traffic outside the local network?",
    choices: [
      { id: "a", label: "Default gateway" },
      { id: "b", label: "Monitor refresh rate" },
      { id: "c", label: "Printer queue name" },
    ],
    answerId: "a",
    explanation:
      "The default gateway is the router the device uses to reach other networks.",
  },
  {
    id: "cloud-q1",
    pathSlug: "cloud",
    prompt: "In the shared responsibility model, who usually patches a SaaS email app?",
    choices: [
      { id: "a", label: "The cloud provider" },
      { id: "b", label: "Each employee’s home ISP" },
      { id: "c", label: "The office printer vendor" },
    ],
    answerId: "a",
    explanation:
      "With SaaS, the provider runs the application. The customer still manages accounts, access, and data handling.",
  },
  {
    id: "sec-q1",
    pathSlug: "cybersecurity",
    prompt: "What is the safest first response to a surprise MFA prompt you did not start?",
    choices: [
      { id: "a", label: "Deny it and report it" },
      { id: "b", label: "Approve it so the alerts stop" },
      { id: "c", label: "Post a screenshot of the prompt in a public chat" },
    ],
    answerId: "a",
    explanation:
      "An unexpected MFA prompt can mean someone already has the password. Deny, then report through the real support channel.",
  },
  {
    id: "mbc-q1",
    pathSlug: "medical-billing-and-coding",
    prompt: "ICD-10-CM codes mainly describe what?",
    choices: [
      { id: "a", label: "The diagnosis, or why the patient was seen" },
      { id: "b", label: "The brand of exam table in the room" },
      { id: "c", label: "The Wi-Fi password for the clinic" },
    ],
    answerId: "a",
    explanation:
      "ICD-10-CM is the diagnosis code set. CPT describes the procedure or service.",
  },
  {
    id: "dc-q1",
    pathSlug: "data-center-tech",
    prompt: "What does “remote hands” usually mean in a data center?",
    choices: [
      { id: "a", label: "An on-site tech doing a physical task for someone who is not there" },
      { id: "b", label: "A video game played during a night shift" },
      { id: "c", label: "A cloud billing dashboard" },
    ],
    answerId: "a",
    explanation:
      "Remote hands is on-site work: reboot, reseat, swap, or check a device for a remote customer or team.",
  },
  {
    id: "voip-q1",
    pathSlug: "telecom-and-voip",
    prompt: "One person has no audio, but the rest of the office phones work. Where do you start?",
    choices: [
      { id: "a", label: "That user’s handset, headset, and local connection" },
      { id: "b", label: "Replace the provider circuit for the whole building" },
      { id: "c", label: "Rebuild the company DNS from scratch" },
    ],
    answerId: "a",
    explanation:
      "Scope the ticket. One phone is usually a device, cable, or local registration problem.",
  },
  {
    id: "hit-q1",
    pathSlug: "health-it",
    prompt: "A nurse asks you to text a photo of a patient chart to your personal phone. What do you do?",
    choices: [
      { id: "a", label: "Refuse and use the approved support process" },
      { id: "b", label: "Send it, then delete the photo later" },
      { id: "c", label: "Post it in a public study group with the name cropped" },
    ],
    answerId: "a",
    explanation:
      "Chart photos on personal devices are a privacy incident. Use the clinic’s approved tools only.",
  },
  {
    id: "de-q1",
    pathSlug: "data-entry",
    prompt: "A source form is missing a required date. What should a careful data entry clerk do?",
    choices: [
      { id: "a", label: "Flag it instead of inventing a date" },
      { id: "b", label: "Guess today’s date to keep the queue moving" },
      { id: "c", label: "Copy the date from the previous unrelated record" },
    ],
    answerId: "a",
    explanation:
      "Invented data is worse than a flagged gap. Accuracy is the job.",
  },
];

export function resourcesForPath(slug: PathSlug | "all"): LearnResource[] {
  if (slug === "all") return LEARN_RESOURCES;
  return LEARN_RESOURCES.filter(
    (resource) =>
      resource.pathSlugs === "all" || resource.pathSlugs.includes(slug),
  );
}

export function guidesForPath(slug: PathSlug | "all"): CertStudyGuide[] {
  if (slug === "all") return CERT_STUDY_GUIDES;
  return CERT_STUDY_GUIDES.filter((guide) => guide.pathSlugs.includes(slug));
}

export function questionsForPath(slug: PathSlug | "all"): PracticeQuestion[] {
  if (slug === "all") return PRACTICE_QUESTIONS;
  return PRACTICE_QUESTIONS.filter((question) => question.pathSlug === slug);
}
