import type { PortfolioData } from "@/lib/portfolio";

export const SAMPLE_PORTFOLIO: PortfolioData = {
  fullName: "Jordan Hale",
  previousIndustry: "K-12 education",
  previousRole: "High school science teacher",
  targetRole: "IT Support Specialist",
  headline: "Former teacher moving into IT support, with labs in Windows, ticketing, and customer troubleshooting.",
  bio: "I spent eight years as a high school science teacher, where I documented procedures, calmed frustrated people, and explained technical ideas in plain language. I am moving into IT support and have been practicing ticket-style troubleshooting in a home lab. I am targeting an IT Support Specialist role where I can support users, follow a process, and keep learning on the job.",
  transferableSkills: [
    "Clear documentation",
    "De-escalation",
    "Process following",
    "Training others",
  ],
  techSkills: [
    "Windows 11",
    "Active Directory basics",
    "Ticketing",
    "Wi-Fi troubleshooting",
    "Google Workspace",
  ],
  certifications: ["Google IT Support (in progress)", "CompTIA A+ study"],
  projects: [
    {
      title: "Home lab help desk",
      summary:
        "Built a small Windows lab and practiced password resets, printer setup, and Wi-Fi troubleshooting using a simple ticket log.",
      techStack: "Windows 11, VirtualBox, Google Sheets",
      impact:
        "Resolved 25 practice tickets and documented each fix so the same issue took less time the second time.",
      url: "https://github.com/example/home-lab-help-desk",
    },
    {
      title: "Classroom device refresh notes",
      summary:
        "Wrote a step-by-step guide for resetting and imaging classroom laptops before the school year started.",
      techStack: "Windows, Google Admin, documentation",
      impact:
        "Cut device setup questions from teachers during the first week of school by giving them one checklist.",
      url: "https://github.com/example/classroom-device-notes",
    },
  ],
  email: "jordan.hale@email.com",
  github: "https://github.com/example",
  linkedin: "https://www.linkedin.com/in/example",
  theme: "nxthop",
};
