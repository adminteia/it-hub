import type { PathPageSlug } from "@/data/pathPages";

export interface RoadmapTask {
  id: string;
  name: string;
  /** Estimated study hours. Teia can edit these numbers. */
  hours: number;
}

export interface RoadmapStop {
  name: string;
  pic: string;
  tasks: RoadmapTask[];
}

export interface MyRoadmap {
  slug: PathPageSlug;
  color: string;
  title: string;
  goalLabel: string;
  firstJobLabel: string;
  certLabel: string;
  firstJobStop: number;
  certStop: number;
  stops: RoadmapStop[];
}

export const HOURS_PER_WEEK = [3, 5, 10, 15] as const;

export const SAMPLE_ROADMAP_SLUG: PathPageSlug = "networking";
export const SAMPLE_START = "retail";

function tasks(
  prefix: string,
  items: Array<[string, number]>,
): RoadmapTask[] {
  return items.map(([name, hours], index) => ({
    id: `${prefix}-${index}`,
    name,
    hours,
  }));
}

export const MY_ROADMAPS: Record<PathPageSlug, MyRoadmap> = {
  networking: {
    slug: "networking",
    color: "#6f9bf5",
    title: "Your route to network admin",
    goalLabel: "Network admin",
    firstJobLabel: "First IT job",
    certLabel: "CCNA certified",
    firstJobStop: 2,
    certStop: 3,
    stops: [
      {
        name: "Learn the basics",
        pic: "/art/retail.svg",
        tasks: tasks("0", [
          ["Name every part inside a computer", 8],
          ["Install Windows on an old laptop", 8],
          ["Explain what an IP address does", 8],
          ["Write up one fix like a ticket", 6],
        ]),
      },
      {
        name: "CompTIA A+",
        pic: "/art/j-help.svg",
        tasks: tasks("1", [
          ["Finish the Core 1 topics", 40],
          ["Pass a Core 1 practice test", 20],
          ["Pass the Core 1 exam", 20],
          ["Pass the Core 2 exam", 40],
        ]),
      },
      {
        name: "First IT job",
        pic: "/art/biz.svg",
        tasks: tasks("2", [
          ["Rewrite your resume around customer service", 8],
          ["Practice three interview stories", 8],
          ["Apply to 15 help desk jobs", 24],
        ]),
      },
      {
        name: "CCNA",
        pic: "/art/j-net.svg",
        tasks: tasks("3", [
          ["Build a small office in Packet Tracer", 40],
          ["Set up VLANs and routing in a lab", 60],
          ["Check which exam version you will take", 1],
          ["Pass the CCNA", 90],
        ]),
      },
      { name: "Network admin", pic: "/art/j-sys.svg", tasks: [] },
    ],
  },
  "help-desk": {
    slug: "help-desk",
    color: "#f5bb52",
    title: "Your route to help desk",
    goalLabel: "Help desk",
    firstJobLabel: "First IT job",
    certLabel: "A+ certified",
    firstJobStop: 3,
    certStop: 1,
    stops: [
      {
        name: "Learn the basics",
        pic: "/art/retail.svg",
        tasks: tasks("0", [
          ["Name every part inside a computer", 8],
          ["Install Windows on an old laptop", 8],
          ["Join a laptop to Wi-Fi and explain each step", 4],
          ["Write up one fix like a ticket", 6],
        ]),
      },
      {
        name: "CompTIA A+",
        pic: "/art/j-help.svg",
        tasks: tasks("1", [
          ["Finish the Core 1 topics", 40],
          ["Pass a Core 1 practice test", 20],
          ["Pass the Core 1 exam", 20],
          ["Pass the Core 2 exam", 40],
        ]),
      },
      {
        name: "Fix real things",
        pic: "/art/cs.svg",
        tasks: tasks("2", [
          ["Help a relative with their Wi-Fi", 4],
          ["Write three ticket notes from real fixes", 6],
        ]),
      },
      {
        name: "First IT job",
        pic: "/art/biz.svg",
        tasks: tasks("3", [
          ["Rewrite your resume around customer service", 8],
          ["Practice three interview stories", 8],
          ["Apply to 15 help desk jobs", 24],
        ]),
      },
      { name: "Help desk", pic: "/art/j-help.svg", tasks: [] },
    ],
  },
  cloud: {
    slug: "cloud",
    color: "#bba6f5",
    title: "Your route to cloud",
    goalLabel: "Cloud support",
    firstJobLabel: "First IT job",
    certLabel: "Cloud Practitioner",
    firstJobStop: 2,
    certStop: 3,
    stops: [
      {
        name: "Learn Linux and networking",
        pic: "/art/retail.svg",
        tasks: tasks("0", [
          ["Use a Linux terminal for everyday files", 12],
          ["Explain IP, DNS and a default gateway", 8],
          ["Sketch how a request leaves a laptop", 4],
        ]),
      },
      {
        name: "AWS Cloud Practitioner",
        pic: "/art/j-cloud.svg",
        tasks: tasks("1", [
          ["Finish the Cloud Practitioner topics", 30],
          ["Pass a practice exam", 8],
          ["Pass the Cloud Practitioner exam", 12],
        ]),
      },
      {
        name: "First IT job",
        pic: "/art/j-help.svg",
        tasks: tasks("2", [
          ["Rewrite your resume around support or ops", 8],
          ["Practice three interview stories", 8],
          ["Apply to 15 support or cloud support jobs", 24],
        ]),
      },
      {
        name: "Put something online",
        pic: "/art/j-web.svg",
        tasks: tasks("3", [
          ["Set a billing alert", 1],
          ["Host a small site", 12],
          ["Read a cloud bill and find waste", 4],
        ]),
      },
      { name: "Cloud support", pic: "/art/j-cloud.svg", tasks: [] },
    ],
  },
  cybersecurity: {
    slug: "cybersecurity",
    color: "#40dfc0",
    title: "Your route to security analyst",
    goalLabel: "Security analyst",
    firstJobLabel: "First IT job",
    certLabel: "Security cert",
    firstJobStop: 2,
    certStop: 3,
    stops: [
      {
        name: "Learn IT first",
        pic: "/art/retail.svg",
        tasks: tasks("0", [
          ["Explain how a laptop joins a network", 8],
          ["Reset an account and write the ticket", 4],
          ["Spot a fake email and say why", 4],
        ]),
      },
      {
        name: "First IT job",
        pic: "/art/j-help.svg",
        tasks: tasks("1", [
          ["Rewrite your resume around support", 8],
          ["Practice three interview stories", 8],
          ["Apply to 15 help desk jobs", 24],
        ]),
      },
      {
        name: "Starter cert",
        pic: "/art/j-sec.svg",
        tasks: tasks("2", [
          ["Study ISC2 Certified in Cybersecurity", 30],
          ["Pass a practice test", 8],
          ["Sit the entry exam", 12],
        ]),
      },
      {
        name: "Home lab",
        pic: "/art/j-sys.svg",
        tasks: tasks("3", [
          ["Install a free monitoring tool", 8],
          ["Trigger an alert and write up what you saw", 6],
        ]),
      },
      { name: "Security analyst", pic: "/art/j-sec.svg", tasks: [] },
    ],
  },
  "medical-coding": {
    slug: "medical-coding",
    color: "#ff93b4",
    title: "Your route to medical coding",
    goalLabel: "Medical coder",
    firstJobLabel: "First records job",
    certLabel: "CPC or CCA",
    firstJobStop: 3,
    certStop: 2,
    stops: [
      {
        name: "Learn the language",
        pic: "/art/health.svg",
        tasks: tasks("0", [
          ["Learn common medical terms", 20],
          ["Read a sample chart and say what happened", 8],
        ]),
      },
      {
        name: "Anatomy basics",
        pic: "/art/j-code.svg",
        tasks: tasks("1", [
          ["Name the body systems used on claims", 16],
          ["Match five injuries to the right body part", 6],
        ]),
      },
      {
        name: "CPC or CCA",
        pic: "/art/j-hit.svg",
        tasks: tasks("2", [
          ["Study coding guidelines", 40],
          ["Pass a practice exam", 12],
          ["Sit the entry exam", 16],
        ]),
      },
      {
        name: "First records job",
        pic: "/art/office.svg",
        tasks: tasks("3", [
          ["Rewrite your resume around records work", 8],
          ["Apply to billing, front desk and records jobs", 16],
        ]),
      },
      { name: "Medical coder", pic: "/art/j-code.svg", tasks: [] },
    ],
  },
  "data-center": {
    slug: "data-center",
    color: "#f5bb52",
    title: "Your route to data center tech",
    goalLabel: "Data center tech",
    firstJobLabel: "First tech job",
    certLabel: "A+ certified",
    firstJobStop: 3,
    certStop: 1,
    stops: [
      {
        name: "Learn the hardware",
        pic: "/art/trade.svg",
        tasks: tasks("0", [
          ["Take apart an old computer", 8],
          ["Name each part and put it back", 6],
        ]),
      },
      {
        name: "CompTIA A+",
        pic: "/art/j-help.svg",
        tasks: tasks("1", [
          ["Finish the Core 1 topics", 40],
          ["Pass the Core 1 exam", 20],
          ["Pass the Core 2 exam", 40],
        ]),
      },
      {
        name: "Clean cabling",
        pic: "/art/l-cable.svg",
        tasks: tasks("2", [
          ["Make and test three network cables", 8],
          ["Label both ends and photograph the work", 2],
        ]),
      },
      {
        name: "First tech job",
        pic: "/art/j-dc.svg",
        tasks: tasks("3", [
          ["Search data center jobs by city", 4],
          ["Apply to 10 night or contract roles", 16],
        ]),
      },
      { name: "Data center tech", pic: "/art/j-dc.svg", tasks: [] },
    ],
  },
  telecom: {
    slug: "telecom",
    color: "#66c6ee",
    title: "Your route to telecom",
    goalLabel: "Telecom tech",
    firstJobLabel: "First field job",
    certLabel: "Network basics",
    firstJobStop: 3,
    certStop: 1,
    stops: [
      {
        name: "Learn the phones",
        pic: "/art/retail.svg",
        tasks: tasks("0", [
          ["Explain how a desk phone gets power", 4],
          ["Trace a call from desk to switch", 6],
        ]),
      },
      {
        name: "Network basics",
        pic: "/art/j-net.svg",
        tasks: tasks("1", [
          ["Learn IP, PoE and VLANs in plain English", 16],
          ["Practice a small office layout", 12],
        ]),
      },
      {
        name: "Hands-on fixes",
        pic: "/art/j-tel.svg",
        tasks: tasks("2", [
          ["Swap a cable and retest a dead phone", 4],
          ["Write up three phone tickets", 6],
        ]),
      },
      {
        name: "First field job",
        pic: "/art/biz.svg",
        tasks: tasks("3", [
          ["Rewrite your resume around field work", 8],
          ["Apply to 10 VoIP or telecom jobs", 16],
        ]),
      },
      { name: "Telecom tech", pic: "/art/j-tel.svg", tasks: [] },
    ],
  },
  "health-it": {
    slug: "health-it",
    color: "#80d58e",
    title: "Your route to health IT",
    goalLabel: "Health IT",
    firstJobLabel: "Hospital help desk",
    certLabel: "Health records study",
    firstJobStop: 2,
    certStop: 3,
    stops: [
      {
        name: "Learn both sides",
        pic: "/art/health.svg",
        tasks: tasks("0", [
          ["Learn the medical terms you will hear", 16],
          ["Explain HIPAA in plain language", 6],
        ]),
      },
      {
        name: "IT basics",
        pic: "/art/j-help.svg",
        tasks: tasks("1", [
          ["Reset accounts and write tickets", 8],
          ["Explain access by job role", 4],
        ]),
      },
      {
        name: "Hospital help desk",
        pic: "/art/office.svg",
        tasks: tasks("2", [
          ["Rewrite your resume around clinic or support work", 8],
          ["Apply to hospital help desk and records jobs", 16],
        ]),
      },
      {
        name: "System training",
        pic: "/art/j-hit.svg",
        tasks: tasks("3", [
          ["Ask for EHR training on the job", 2],
          ["Shadow one update from test to live", 6],
        ]),
      },
      { name: "Health IT", pic: "/art/j-hit.svg", tasks: [] },
    ],
  },
  "data-entry": {
    slug: "data-entry",
    color: "#ffa06a",
    title: "Your route to data entry",
    goalLabel: "Data entry",
    firstJobLabel: "First office job",
    certLabel: "Spreadsheet skills",
    firstJobStop: 3,
    certStop: 1,
    stops: [
      {
        name: "Get fast and accurate",
        pic: "/art/office.svg",
        tasks: tasks("0", [
          ["Practice typing for accuracy", 10],
          ["Time a clean page with no mistakes", 4],
        ]),
      },
      {
        name: "Spreadsheets",
        pic: "/art/j-data.svg",
        tasks: tasks("1", [
          ["Sort, filter and clean a messy list", 8],
          ["Write three simple formulas", 6],
        ]),
      },
      {
        name: "Watch for scams",
        pic: "/art/j-sec.svg",
        tasks: tasks("2", [
          ["List the signs of a fake remote job", 2],
          ["Check one posting against those signs", 1],
        ]),
      },
      {
        name: "First office job",
        pic: "/art/j-entry.svg",
        tasks: tasks("3", [
          ["Rewrite your resume around accuracy", 6],
          ["Apply to 10 records or data entry jobs", 12],
        ]),
      },
      { name: "Data entry", pic: "/art/j-entry.svg", tasks: [] },
    ],
  },
  "web-design": {
    slug: "web-design",
    color: "#bba6f5",
    title: "Your route to web design",
    goalLabel: "Web designer",
    firstJobLabel: "First design job",
    certLabel: "Portfolio ready",
    firstJobStop: 3,
    certStop: 2,
    stops: [
      {
        name: "HTML and CSS",
        pic: "/art/arts.svg",
        tasks: tasks("0", [
          ["Build a one-page site in a browser", 12],
          ["Make it readable on a phone", 6],
        ]),
      },
      {
        name: "Design tool",
        pic: "/art/j-web.svg",
        tasks: tasks("1", [
          ["Copy a page you like in Figma", 8],
          ["Design one page of your own", 10],
        ]),
      },
      {
        name: "Three projects",
        pic: "/art/cs.svg",
        tasks: tasks("2", [
          ["Finish a local shop page", 16],
          ["Finish a club or friend project", 16],
          ["Write before, after and why for each", 6],
        ]),
      },
      {
        name: "Portfolio online",
        pic: "/art/biz.svg",
        tasks: tasks("3", [
          ["Publish three projects", 8],
          ["Apply to agencies, schools and small companies", 12],
        ]),
      },
      { name: "Web designer", pic: "/art/j-web.svg", tasks: [] },
    ],
  },
};

export function getMyRoadmap(slug: PathPageSlug): MyRoadmap {
  return MY_ROADMAPS[slug];
}

export function flattenRoadmapTasks(roadmap: MyRoadmap) {
  return roadmap.stops.flatMap((stop, stopIndex) =>
    stop.tasks.map((task) => ({ ...task, stop: stopIndex })),
  );
}

export function formatStudyTime(hours: number, hoursPerWeek: number): string {
  if (!hours) return "Done";
  const weeks = Math.ceil(hours / hoursPerWeek);
  if (weeks < 9) return weeks + (weeks === 1 ? " week" : " weeks");
  return Math.round(weeks / 4.35) + " months";
}
