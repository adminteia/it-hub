import type { PathSlug } from "@/data/paths";

export interface RoadmapStep {
  id: string;
  title: string;
  detail: string;
}

export interface PathRoadmap {
  slug: PathSlug;
  timeline: string;
  payRange: string;
  overview: string;
  certifications: { name: string; note: string }[];
  lessonSlugs: string[];
  steps: RoadmapStep[];
}

export const ROADMAPS: PathRoadmap[] = [
  {
    slug: "help-desk",
    timeline: "3–6 months of part-time study, then apply while you keep learning",
    payRange: "$38,000–$52,000 typical U.S. entry range",
    overview:
      "Help desk is the usual first IT job. You reset accounts, fix everyday device issues, write tickets, and escalate what you cannot solve yet.",
    certifications: [
      { name: "Google IT Support", note: "Gentle first course if exams feel like too much." },
      { name: "CompTIA A+", note: "The credential most support job posts still recognize." },
    ],
    lessonSlugs: [
      "how-it-and-tech-roles-fit-together",
      "troubleshooting-and-ticketing-fundamentals",
      "translating-non-tech-experience",
    ],
    steps: [
      {
        id: "hd-1",
        title: "Learn the support loop",
        detail: "Practice asking what changed, checking the simple cause first, and writing a ticket someone else can continue.",
      },
      {
        id: "hd-2",
        title: "Get comfortable with Windows, Wi-Fi, and accounts",
        detail: "Reset a password, join Wi-Fi, install a printer, and explain each step in plain language.",
      },
      {
        id: "hd-3",
        title: "Study toward A+ or Google IT Support",
        detail: "Pick one starter credential and follow a weekly hour budget you can keep.",
      },
      {
        id: "hd-4",
        title: "Build three support stories",
        detail: "Translate past customer, classroom, or clinic work into situation, action, process, and result.",
      },
      {
        id: "hd-5",
        title: "Apply to help desk and desktop support roles",
        detail: "Target titles like IT support specialist, service desk analyst, and desktop technician.",
      },
    ],
  },
  {
    slug: "networking",
    timeline: "4–8 months if you already know basic troubleshooting",
    payRange: "$48,000–$65,000 typical U.S. entry range",
    overview:
      "Junior networking work is about connectivity: addresses, Wi-Fi, cables, and knowing which hop failed.",
    certifications: [
      { name: "CompTIA Network+", note: "The usual next cert after support basics." },
      { name: "Cisco CCST Networking or CCNA", note: "Useful if job posts mention Cisco gear." },
    ],
    lessonSlugs: [
      "networking-basics-in-plain-english",
      "troubleshooting-and-ticketing-fundamentals",
    ],
    steps: [
      {
        id: "net-1",
        title: "Learn IP, gateway, DNS, and Wi-Fi",
        detail: "Find those values on your own devices and explain them without jargon.",
      },
      {
        id: "net-2",
        title: "Practice a “cannot reach this site” check",
        detail: "Separate one-device problems from whole-office problems.",
      },
      {
        id: "net-3",
        title: "Study Network+ or a Cisco starter path",
        detail: "Use free videos plus the official exam objectives.",
      },
      {
        id: "net-4",
        title: "Build a tiny home lab",
        detail: "Document a router, a switch or two devices, and a simple diagram.",
      },
      {
        id: "net-5",
        title: "Apply to NOC and junior network roles",
        detail: "Look for NOC technician, network support, and field network tech titles.",
      },
    ],
  },
  {
    slug: "cloud",
    timeline: "4–8 months of part-time study",
    payRange: "$55,000–$75,000 typical U.S. entry range",
    overview:
      "Cloud support is about accounts, shared responsibility, and helping teams run apps in someone else’s data center.",
    certifications: [
      { name: "AWS Cloud Practitioner", note: "Foundational AWS literacy." },
      { name: "Microsoft AZ-900", note: "Foundational Azure literacy for Microsoft shops." },
    ],
    lessonSlugs: [
      "cloud-and-security-essentials",
      "how-it-and-tech-roles-fit-together",
    ],
    steps: [
      {
        id: "cloud-1",
        title: "Learn IaaS, PaaS, SaaS, and shared responsibility",
        detail: "Explain each with one real example from work or daily life.",
      },
      {
        id: "cloud-2",
        title: "Create a free-tier AWS or Azure account",
        detail: "Turn on billing alerts before you click around.",
      },
      {
        id: "cloud-3",
        title: "Finish a free Cloud Practitioner or AZ-900 path",
        detail: "Use AWS Skill Builder or Microsoft Learn, then take practice questions.",
      },
      {
        id: "cloud-4",
        title: "Document one small cloud project",
        detail: "A static site, a storage bucket, or a locked-down user account is enough.",
      },
      {
        id: "cloud-5",
        title: "Apply to cloud support and junior operations roles",
        detail: "Pair cloud literacy with support skills so you can talk to users and tickets.",
      },
    ],
  },
  {
    slug: "cybersecurity",
    timeline: "6–12 months, usually after some IT foundation",
    payRange: "$55,000–$78,000 typical U.S. entry range",
    overview:
      "Security work starts with knowing the systems you protect. Most career changers build support or networking basics first.",
    certifications: [
      { name: "CompTIA Security+", note: "Common baseline on government and contractor posts." },
      { name: "Google Cybersecurity Certificate", note: "A guided intro if you want a course before the exam." },
    ],
    lessonSlugs: [
      "cloud-and-security-essentials",
      "troubleshooting-and-ticketing-fundamentals",
    ],
    steps: [
      {
        id: "sec-1",
        title: "Get IT foundations in place",
        detail: "Accounts, networking basics, and troubleshooting make security alerts make sense.",
      },
      {
        id: "sec-2",
        title: "Practice everyday security habits",
        detail: "MFA, password managers, updates, and spotting a fake login page.",
      },
      {
        id: "sec-3",
        title: "Study Security+ or a guided security course",
        detail: "Use the current exam version only.",
      },
      {
        id: "sec-4",
        title: "Write up one home investigation",
        detail: "Review a phishing sample or your own account logs and document what you checked.",
      },
      {
        id: "sec-5",
        title: "Apply to SOC trainee, security support, and IT roles with a security tilt",
        detail: "A first job can still be support while you keep studying.",
      },
    ],
  },
  {
    slug: "medical-billing-and-coding",
    timeline: "4–9 months, depending on the credential you choose",
    payRange: "$36,000–$48,000 typical U.S. entry range",
    overview:
      "Billing and coding turns clinical work into codes and claims. Accuracy, privacy, and persistence with denials matter more than a CS degree.",
    certifications: [
      { name: "CCA or CPC prep", note: "AHIMA CCA or AAPC CPC are common starter credentials." },
      { name: "HIPAA privacy basics", note: "Employers expect you to handle records carefully." },
    ],
    lessonSlugs: [
      "medical-billing-and-coding-starter",
      "translating-non-tech-experience",
    ],
    steps: [
      {
        id: "mbc-1",
        title: "Learn how a claim moves",
        detail: "Visit, documentation, codes, claim, payer response, denial or payment.",
      },
      {
        id: "mbc-2",
        title: "Study ICD-10, CPT, and HCPCS at a beginner level",
        detail: "Focus on why codes exist before you memorize long lists.",
      },
      {
        id: "mbc-3",
        title: "Practice privacy habits",
        detail: "Treat sample records like real PHI: minimum necessary, no screenshots in chat.",
      },
      {
        id: "mbc-4",
        title: "Choose CCA, CPC, or an employer training track",
        detail: "Confirm current exam details on AHIMA or AAPC before you pay.",
      },
      {
        id: "mbc-5",
        title: "Apply to billing, coding apprentice, and revenue-cycle roles",
        detail: "Clinics, hospitals, and remote billing companies all hire entry staff.",
      },
    ],
  },
  {
    slug: "data-center-tech",
    timeline: "3–6 months of hands-on prep",
    payRange: "$42,000–$58,000 typical U.S. entry range",
    overview:
      "Data center technicians keep hardware healthy: tickets, racks, cables, drives, and following a procedure in a loud, careful building.",
    certifications: [
      { name: "CompTIA A+ or Server+", note: "Hardware and OS basics help on day one." },
      { name: "Vendor safety and site training", note: "Many employers train on their own floor procedures." },
    ],
    lessonSlugs: [
      "data-center-tech-starter",
      "troubleshooting-and-ticketing-fundamentals",
    ],
    steps: [
      {
        id: "dc-1",
        title: "Learn rack, cable, and ticket basics",
        detail: "Know what a crash cart, PDU, and remote hands ticket are.",
      },
      {
        id: "dc-2",
        title: "Practice hardware swaps safely",
        detail: "RAM, drives, and cables on a spare machine, with notes.",
      },
      {
        id: "dc-3",
        title: "Study A+ hardware objectives",
        detail: "Power, cooling awareness, and ESD habits matter in interviews.",
      },
      {
        id: "dc-4",
        title: "Show you can follow a procedure",
        detail: "Trades, warehouse, military, and clinic process work all count.",
      },
      {
        id: "dc-5",
        title: "Apply to data center technician and remote-hands roles",
        detail: "Look near cloud regions and colocation sites, and be ready for shifts.",
      },
    ],
  },
  {
    slug: "telecom-and-voip",
    timeline: "3–6 months",
    payRange: "$42,000–$58,000 typical U.S. entry range",
    overview:
      "Telecom and VoIP techs keep business phones and circuits working. You will troubleshoot handsets, softphones, and “the phones are down” tickets.",
    certifications: [
      { name: "CompTIA Network+", note: "Voice rides on the network, so addressing still matters." },
      { name: "Vendor VoIP admin courses", note: "Useful after you land interviews with a specific platform." },
    ],
    lessonSlugs: [
      "telecom-and-voip-starter",
      "networking-basics-in-plain-english",
    ],
    steps: [
      {
        id: "voip-1",
        title: "Learn how a VoIP call gets from phone to phone",
        detail: "Handset or app, local network, SIP, and the provider.",
      },
      {
        id: "voip-2",
        title: "Practice user-facing phone troubleshooting",
        detail: "No dial tone, one-way audio, and a headset that will not register.",
      },
      {
        id: "voip-3",
        title: "Study basic networking",
        detail: "QoS and VLANs can wait; IP, DHCP, and Wi-Fi cannot.",
      },
      {
        id: "voip-4",
        title: "Collect customer-support stories",
        detail: "Retail, field service, and dispatch work translate well.",
      },
      {
        id: "voip-5",
        title: "Apply to VoIP support and telecom field roles",
        detail: "MSPs, ISPs, and business phone vendors hire for this.",
      },
    ],
  },
  {
    slug: "health-it",
    timeline: "4–8 months",
    payRange: "$45,000–$62,000 typical U.S. entry range",
    overview:
      "Health IT support keeps EHR systems, clinic devices, and privacy rules working so care teams can see patients.",
    certifications: [
      { name: "CompTIA A+", note: "Device and account support still shows up every day." },
      { name: "EHR vendor training", note: "Epic, Cerner/Oracle, or athenahealth training often happens on the job." },
    ],
    lessonSlugs: [
      "health-it-starter",
      "troubleshooting-and-ticketing-fundamentals",
    ],
    steps: [
      {
        id: "hit-1",
        title: "Learn what an EHR is and who uses it",
        detail: "Front desk, nurses, billers, and providers all touch different screens.",
      },
      {
        id: "hit-2",
        title: "Practice clinic-style support",
        detail: "Badge login, printer, scanner, and “the chart will not open.”",
      },
      {
        id: "hit-3",
        title: "Study HIPAA at a practical level",
        detail: "Know what you may repeat, store, or screenshot. The answer is usually “almost nothing.”",
      },
      {
        id: "hit-4",
        title: "Translate healthcare experience",
        detail: "If you already worked in a clinic, that is a hiring advantage. Write it down.",
      },
      {
        id: "hit-5",
        title: "Apply to health IT support and EHR analyst trainee roles",
        detail: "Hospitals, clinics, and EHR vendors all have entry support seats.",
      },
    ],
  },
  {
    slug: "data-entry",
    timeline: "2–8 weeks to become job-ready for many roles",
    payRange: "$32,000–$42,000 typical U.S. entry range",
    overview:
      "Data entry is paid computer work built on speed, accuracy, and following a format. Many people use it as a first step while they study a longer IT path.",
    certifications: [
      { name: "Typing and spreadsheet practice", note: "A public typing test and clean Excel or Sheets habits beat a fancy cert." },
      { name: "Optional Microsoft Office specialist", note: "Useful if a posting asks for Excel specifically." },
    ],
    lessonSlugs: [
      "data-entry-starter",
      "building-your-first-study-routine",
    ],
    steps: [
      {
        id: "de-1",
        title: "Build typing speed and accuracy",
        detail: "Aim for steady accuracy first. Speed follows.",
      },
      {
        id: "de-2",
        title: "Practice spreadsheets and forms",
        detail: "Copy records, check duplicates, and keep columns consistent.",
      },
      {
        id: "de-3",
        title: "Learn basic privacy and quality checks",
        detail: "Do not paste real personal data into random websites.",
      },
      {
        id: "de-4",
        title: "Make a one-page work sample",
        detail: "A cleaned spreadsheet with notes on your checks is enough.",
      },
      {
        id: "de-5",
        title: "Apply, and keep one longer IT path in view",
        detail: "Help desk, billing, or health IT are common next steps.",
      },
    ],
  },
];

export function getRoadmapBySlug(slug: string): PathRoadmap | undefined {
  return ROADMAPS.find((roadmap) => roadmap.slug === slug);
}
