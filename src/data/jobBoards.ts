import { JobBoard } from "@/lib/types";

export const jobBoards: JobBoard[] = [
  {
    id: "indeed",
    name: "Indeed",
    url: "https://www.indeed.com",
    description: "The biggest general job board — huge volume of help desk and IT support postings.",
    bestFor: "General / high volume",
  },
  {
    id: "linkedin",
    name: "LinkedIn Jobs",
    url: "https://www.linkedin.com/jobs",
    description: "Job search plus networking — following IT recruiters and alumni here pays off.",
    bestFor: "Networking + general",
  },
  {
    id: "dice",
    name: "Dice",
    url: "https://www.dice.com",
    description: "Tech-focused job board, strong for IT, networking, and sysadmin roles specifically.",
    bestFor: "Tech-specific",
  },
  {
    id: "usajobs",
    name: "USAJOBS",
    url: "https://www.usajobs.gov",
    description: "Official U.S. federal government job board — includes entry-level IT specialist roles (often GS-5 to GS-9).",
    bestFor: "Government / federal",
  },
  {
    id: "clearancejobs",
    name: "ClearanceJobs",
    url: "https://www.clearancejobs.com",
    description: "For roles tied to government contractors, useful if you have or are pursuing a security clearance.",
    bestFor: "Government contractor",
  },
  {
    id: "cybersn",
    name: "CyberSN",
    url: "https://cybersn.com",
    description: "Focused specifically on cybersecurity roles, including entry-level SOC analyst positions.",
    bestFor: "Cybersecurity",
  },
  {
    id: "glassdoor",
    name: "Glassdoor",
    url: "https://www.glassdoor.com",
    description: "Job postings plus company reviews and reported salary ranges — useful for vetting an offer.",
    bestFor: "General + company research",
  },
  {
    id: "handshake",
    name: "Handshake",
    url: "https://joinhandshake.com",
    description: "Career-services platform tied to schools and bootcamps — check if your program has access.",
    bestFor: "Students / recent grads",
  },
  {
    id: "builtin",
    name: "Built In",
    url: "https://builtin.com",
    description: "Tech job board organized by city, good for finding local IT roles at startups and tech companies.",
    bestFor: "Local tech scenes",
  },
];
