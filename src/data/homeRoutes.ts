export type HomeAudience = "grad" | "switch";

export type JobArtId =
  | "help"
  | "net"
  | "cloud"
  | "sec"
  | "code"
  | "dc"
  | "tel"
  | "hit"
  | "entry"
  | "web"
  | "data"
  | "sys";

export type HomeStop = readonly [JobArtId, string, string];

export interface HomeBackground {
  id: HomeBackgroundId;
  name: string;
  pic: string;
  color: string;
  title: string;
  why: string;
  now: string;
  skill: string;
  a: HomeStop;
  b: HomeStop;
}

export interface HomePathCard {
  name: string;
  like: string;
  pay: string;
  color: string;
  pic: string;
  href: string;
}

export interface HomeGemCard {
  name: string;
  like: string;
  color: string;
  pic: string;
  href: string;
}

export interface HomeFaq {
  q: string;
  a: string;
}

const art = (id: string) => `/art/${id}.svg`;

export const JOB_ART: Record<JobArtId, string> = {
  help: art("j-help"),
  net: art("j-net"),
  cloud: art("j-cloud"),
  sec: art("j-sec"),
  code: art("j-code"),
  dc: art("j-dc"),
  tel: art("j-tel"),
  hit: art("j-hit"),
  entry: art("j-entry"),
  web: art("j-web"),
  data: art("j-data"),
  sys: art("j-sys"),
};

const HELP: HomeStop = [
  "help",
  "Help desk support",
  "Study CompTIA A+. Median pay $62,890.",
];
const NET: HomeStop = ["net", "Network admin", "Study CCNA. Median pay $99,130."];
const SYS: HomeStop = [
  "sys",
  "Systems analyst",
  "Learn SQL and process mapping. Median pay $105,850.",
];
const SEC: HomeStop = [
  "sec",
  "Security analyst",
  "Study Security+. Median pay $129,180.",
];

export const HOME_PEOPLE: Record<HomeAudience, HomeBackground[]> = {
  switch: [
    {
      id: "retail",
      name: "Retail or food service",
      pic: art("retail"),
      color: "#f5bb52",
      title: "From the counter to the help desk",
      why: "You calm people down and fix the problem while a line forms. That is most of a help desk shift.",
      now: "Customer service",
      skill: "Patience, speed, clear explanations.",
      a: HELP,
      b: NET,
    },
    {
      id: "health",
      name: "Healthcare",
      pic: art("health"),
      color: "#6f9bf5",
      title: "From patient care to health records",
      why: "You know the terms, the charts and the privacy rules. Most IT applicants have to learn all three.",
      now: "Healthcare",
      skill: "Medical terms, charting, HIPAA habits.",
      a: ["code", "Medical coder", "Study for the CPC or CCA. Median pay $51,140."],
      b: [
        "hit",
        "Health IT specialist",
        "Often asks for an associate degree. Median pay $68,020.",
      ],
    },
    {
      id: "teach",
      name: "Teaching",
      pic: art("teach"),
      color: "#bba6f5",
      title: "From the classroom to school IT",
      why: "You explain hard things to people who are frustrated. Good support techs do that all day.",
      now: "Teaching",
      skill: "Explaining, planning, staying calm.",
      a: ["help", "School IT support", "Study CompTIA A+. Median pay $62,890."],
      b: SYS,
    },
    {
      id: "military",
      name: "Military",
      pic: art("military"),
      color: "#40dfc0",
      title: "From service to security",
      why: "You follow procedure under pressure and take access rules seriously. Security teams hire for both.",
      now: "Military service",
      skill: "Discipline, procedure, maybe a clearance.",
      a: [
        "help",
        "IT support",
        "Study Security+, common for defense work. Median pay $62,890.",
      ],
      b: SEC,
    },
    {
      id: "trade",
      name: "Warehouse or trades",
      pic: art("trade"),
      color: "#ff93b4",
      title: "From the floor to the server room",
      why: "You work with your hands, read a diagram and care about doing it safely. Networks need cabling and hardware people.",
      now: "Hands-on work",
      skill: "Tools, safety, finding the fault.",
      a: ["dc", "Field support tech", "Study CompTIA A+. Median pay $62,890."],
      b: NET,
    },
    {
      id: "office",
      name: "Office or admin",
      pic: art("office"),
      color: "#66c6ee",
      title: "From the front office to systems",
      why: "You are already the person people ask when the printer or the spreadsheet breaks. Get paid for it.",
      now: "Office work",
      skill: "Software, detail, knowing how work flows.",
      a: HELP,
      b: SYS,
    },
  ],
  grad: [
    {
      id: "cs",
      name: "Computer science or IT",
      pic: art("cs"),
      color: "#f5bb52",
      title: "From theory to real networks",
      why: "You have the concepts. What employers want next is proof you can fix something that is broken right now.",
      now: "CS or IT degree",
      skill: "Fundamentals, coding, class projects.",
      a: HELP,
      b: NET,
    },
    {
      id: "biz",
      name: "Business",
      pic: art("biz"),
      color: "#6f9bf5",
      title: "From business school to systems",
      why: "You understand why a company needs a system. Many technical people have to learn that part on the job.",
      now: "Business degree",
      skill: "Process, spreadsheets, presenting.",
      a: HELP,
      b: SYS,
    },
    {
      id: "arts",
      name: "English or arts",
      pic: art("arts"),
      color: "#bba6f5",
      title: "From the studio to the web",
      why: "You can write clearly and you notice when something looks wrong. Websites and help guides need both.",
      now: "Arts degree",
      skill: "Writing, design, a portfolio habit.",
      a: HELP,
      b: [
        "web",
        "Web designer",
        "Learn HTML, CSS and accessibility. Median pay $99,520.",
      ],
    },
    {
      id: "science",
      name: "Science or math",
      pic: art("science"),
      color: "#40dfc0",
      title: "From the lab to the database",
      why: "You test one thing at a time and write down what happened. That is how good troubleshooting works.",
      now: "Science degree",
      skill: "Data, method, careful notes.",
      a: HELP,
      b: ["data", "Database admin", "Learn SQL. Median pay $126,760."],
    },
    {
      id: "psych",
      name: "Psychology or social work",
      pic: art("psych"),
      color: "#ff93b4",
      title: "From people skills to tech support",
      why: "You listen for the real problem behind what someone says. Users rarely describe the actual issue first.",
      now: "Psychology degree",
      skill: "Listening, research, asking good questions.",
      a: HELP,
      b: SYS,
    },
    {
      id: "justice",
      name: "Criminal justice",
      pic: art("justice"),
      color: "#66c6ee",
      title: "From criminal justice to cybersecurity",
      why: "You think about evidence, motive and the rules. Security teams investigate the same way, just in log files.",
      now: "Criminal justice degree",
      skill: "Evidence, reports, policy.",
      a: HELP,
      b: SEC,
    },
  ],
};

export const HOME_CORE_PATHS: HomePathCard[] = [
  {
    name: "Help desk",
    like: "You like solving a new puzzle every hour.",
    pay: "Median pay $62,890",
    color: "#f5bb52",
    pic: JOB_ART.help,
    href: "/roadmap/help-desk",
  },
  {
    name: "Networking",
    like: "You want to know how everything connects.",
    pay: "Median pay $99,130",
    color: "#6f9bf5",
    pic: JOB_ART.net,
    href: "/roadmap/networking",
  },
  {
    name: "Cloud",
    like: "You like building things and automating the boring parts.",
    pay: "Usually a second job",
    color: "#bba6f5",
    pic: JOB_ART.cloud,
    href: "/roadmap/cloud",
  },
  {
    name: "Cybersecurity",
    like: "You notice what other people miss.",
    pay: "Median pay $129,180",
    color: "#40dfc0",
    pic: JOB_ART.sec,
    href: "/roadmap/cybersecurity",
  },
];

export const HOME_GEM_JOBS: HomeGemCard[] = [
  {
    name: "Medical coding",
    like: "Turn patient visits into billing codes",
    color: "#ff93b4",
    pic: JOB_ART.code,
    href: "/roadmap/medical-billing-and-coding",
  },
  {
    name: "Data center tech",
    like: "Rack, cable and repair servers",
    color: "#f5bb52",
    pic: JOB_ART.dc,
    href: "/roadmap/data-center-tech",
  },
  {
    name: "Telecom and VoIP",
    like: "Keep the phones working",
    color: "#66c6ee",
    pic: JOB_ART.tel,
    href: "/roadmap/telecom-and-voip",
  },
  {
    name: "Health IT",
    like: "Run the systems hospitals rely on",
    color: "#80d58e",
    pic: JOB_ART.hit,
    href: "/roadmap/health-it",
  },
  {
    name: "Data entry",
    like: "Accurate typing, clean records",
    color: "#ffa06a",
    pic: JOB_ART.entry,
    href: "/roadmap/data-entry",
  },
  {
    name: "Web design",
    like: "Make sites people can use",
    color: "#bba6f5",
    pic: JOB_ART.web,
    href: "/quiz",
  },
];

export const HOME_FAQS: HomeFaq[] = [
  {
    q: "Do I need an IT degree?",
    a: "Not for every job. The Bureau of Labor Statistics says you can qualify for support work with a high school diploma plus IT certifications. Networking and security jobs ask for a bachelor\u2019s more often.",
  },
  {
    q: "I have a degree but no experience. Now what?",
    a: "Make some. Set up a small home lab, break it, fix it and write down what you did. That gives you real answers in an interview.",
  },
  {
    q: "Will I have to take a pay cut?",
    a: "It depends on what you earn now. The US median across all jobs is $50,980. For computer support it is $62,890. New hires usually start below the median.",
  },
  {
    q: "Am I too old to start over?",
    a: "You aren\u2019t starting over. You already know how to show up, deal with people and finish the job. The certs cover the technical part.",
  },
];

export const HOME_PAY_NOTE =
  "An example route. Pay is the US median for the whole field (BLS, May 2025). Starting pay is usually lower.";

export const DEFAULT_AUDIENCE: HomeAudience = "switch";
export const DEFAULT_PICK: Record<HomeAudience, string> = {
  switch: "retail",
  grad: "cs",
};

export const HOME_BACKGROUND_IDS = [
  "retail",
  "health",
  "teach",
  "military",
  "trade",
  "office",
  "cs",
  "biz",
  "arts",
  "science",
  "psych",
  "justice",
] as const;

export type HomeBackgroundId = (typeof HOME_BACKGROUND_IDS)[number];

export function isHomeBackgroundId(value: string): value is HomeBackgroundId {
  return (HOME_BACKGROUND_IDS as readonly string[]).includes(value);
}

export function getHomeBackground(
  id: string,
): HomeBackground | undefined {
  return (
    HOME_PEOPLE.switch.find((item) => item.id === id) ??
    HOME_PEOPLE.grad.find((item) => item.id === id)
  );
}

export function quizHrefForBackground(id: string): string {
  return `/quiz?background=${encodeURIComponent(id)}`;
}

/** Prefill existing quiz answers when a home-page background maps cleanly. */
export const BACKGROUND_QUIZ_PREFILL: Record<
  HomeBackgroundId,
  Record<string, string>
> = {
  retail: { energy: "help-people", people: "calm" },
  health: { healthcare: "worked-there" },
  teach: { people: "calm" },
  military: { security: "curious" },
  trade: { hands: "hardware" },
  office: { energy: "help-people" },
  cs: { timeline: "build-up" },
  biz: {},
  arts: {},
  science: {},
  psych: { people: "calm" },
  justice: { security: "curious" },
};
