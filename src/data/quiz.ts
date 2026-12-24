import { PATH_SLUGS, type PathSlug } from "@/data/paths";

export interface QuizOption {
  id: string;
  label: string;
  scores: Partial<Record<PathSlug, number>>;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  helper: string;
  options: QuizOption[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "energy",
    prompt: "Which kind of work sounds most like a good Tuesday?",
    helper: "Pick the day you would actually enjoy, not the one that sounds impressive.",
    options: [
      {
        id: "help-people",
        label: "Helping a person get unstuck on a computer",
        scores: { "help-desk": 3, "health-it": 1, "telecom-and-voip": 1 },
      },
      {
        id: "trace-connection",
        label: "Tracing why two systems cannot talk",
        scores: { networking: 3, "telecom-and-voip": 2, cloud: 1 },
      },
      {
        id: "protect",
        label: "Spotting what looks off and locking it down",
        scores: { cybersecurity: 3, "health-it": 1 },
      },
      {
        id: "records",
        label: "Making records, codes, or data accurate",
        scores: {
          "medical-billing-and-coding": 3,
          "data-entry": 2,
          "health-it": 1,
        },
      },
    ],
  },
  {
    id: "people",
    prompt: "How do you feel about talking with frustrated people?",
    helper: "Support, telecom, and health IT all include live conversations.",
    options: [
      {
        id: "calm",
        label: "I stay calm and like walking someone through a fix",
        scores: { "help-desk": 3, "telecom-and-voip": 2, "health-it": 2 },
      },
      {
        id: "short",
        label: "I can do it, but I would rather work the system",
        scores: { networking: 2, cloud: 2, "data-center-tech": 2 },
      },
      {
        id: "behind",
        label: "I prefer work that happens behind the scenes",
        scores: {
          cybersecurity: 2,
          "medical-billing-and-coding": 2,
          "data-entry": 2,
          cloud: 1,
        },
      },
    ],
  },
  {
    id: "hands",
    prompt: "Do you want to touch hardware, or stay in software and records?",
    helper: "Neither answer is more “tech.” They point at different first jobs.",
    options: [
      {
        id: "hardware",
        label: "I like cables, devices, racks, and physical setups",
        scores: {
          "data-center-tech": 3,
          networking: 2,
          "telecom-and-voip": 2,
          "help-desk": 1,
        },
      },
      {
        id: "software",
        label: "I would rather live in apps, accounts, and dashboards",
        scores: { cloud: 3, cybersecurity: 2, "health-it": 2 },
      },
      {
        id: "paperwork",
        label: "I like careful paperwork, codes, and clean data",
        scores: {
          "medical-billing-and-coding": 3,
          "data-entry": 3,
        },
      },
    ],
  },
  {
    id: "healthcare",
    prompt: "How close is your background to healthcare or clinics?",
    helper: "Clinic experience is a shortcut into health IT and billing, not a requirement.",
    options: [
      {
        id: "worked-there",
        label: "I have worked in healthcare, billing, or a clinic",
        scores: {
          "health-it": 3,
          "medical-billing-and-coding": 3,
        },
      },
      {
        id: "interested",
        label: "I have not, but healthcare tech interests me",
        scores: {
          "health-it": 2,
          "medical-billing-and-coding": 1,
        },
      },
      {
        id: "other",
        label: "I would rather start outside healthcare",
        scores: {
          "help-desk": 1,
          networking: 1,
          cloud: 1,
          cybersecurity: 1,
          "data-center-tech": 1,
          "telecom-and-voip": 1,
          "data-entry": 1,
        },
      },
    ],
  },
  {
    id: "puzzle",
    prompt: "Which puzzle would you rather solve?",
    helper: "This is about the kind of thinking you already like.",
    options: [
      {
        id: "user-issue",
        label: "A user cannot print, log in, or join a meeting",
        scores: { "help-desk": 3, "health-it": 1 },
      },
      {
        id: "network-issue",
        label: "A whole office lost Wi-Fi or phones",
        scores: { networking: 3, "telecom-and-voip": 3 },
      },
      {
        id: "cloud-issue",
        label: "An app in the cloud is slow or unreachable",
        scores: { cloud: 3, "data-center-tech": 1 },
      },
      {
        id: "claim-issue",
        label: "A claim, chart, or spreadsheet does not match",
        scores: {
          "medical-billing-and-coding": 3,
          "data-entry": 2,
        },
      },
    ],
  },
  {
    id: "security",
    prompt: "When you hear “security,” what is your first reaction?",
    helper: "Cybersecurity usually comes after some IT foundation, but interest still matters.",
    options: [
      {
        id: "curious",
        label: "I want to learn how attacks and defenses work",
        scores: { cybersecurity: 3, networking: 1 },
      },
      {
        id: "practical",
        label: "I care about passwords and safe habits, then other work",
        scores: { "help-desk": 1, cloud: 1, "health-it": 1 },
      },
      {
        id: "later",
        label: "That can wait until I have a first tech job",
        scores: { "help-desk": 1, "data-entry": 1, "data-center-tech": 1 },
      },
    ],
  },
  {
    id: "schedule",
    prompt: "What schedule are you hoping for in a first role?",
    helper: "Pay and hours vary. This just nudges the match.",
    options: [
      {
        id: "office-support",
        label: "A steady support desk, on-site or hybrid",
        scores: { "help-desk": 2, "health-it": 2 },
      },
      {
        id: "shift-hands-on",
        label: "Shifts, field visits, or a data center floor",
        scores: {
          "data-center-tech": 3,
          "telecom-and-voip": 2,
          networking: 1,
        },
      },
      {
        id: "remote-records",
        label: "Remote or quiet work with records and tickets",
        scores: {
          "medical-billing-and-coding": 2,
          "data-entry": 3,
          cloud: 1,
        },
      },
    ],
  },
  {
    id: "timeline",
    prompt: "How soon do you want a first paycheck in this new field?",
    helper: "Every path on nxthop is free to explore. Some first jobs arrive sooner than others.",
    options: [
      {
        id: "soon",
        label: "As soon as I can show basic computer skills",
        scores: { "data-entry": 3, "help-desk": 2, "medical-billing-and-coding": 1 },
      },
      {
        id: "few-months",
        label: "After a few months of focused study",
        scores: {
          "help-desk": 2,
          "telecom-and-voip": 2,
          "data-center-tech": 2,
          "health-it": 1,
        },
      },
      {
        id: "build-up",
        label: "I can study longer for networking, cloud, or security",
        scores: { networking: 2, cloud: 3, cybersecurity: 3 },
      },
    ],
  },
];

export function emptyScores(): Record<PathSlug, number> {
  return PATH_SLUGS.reduce(
    (scores, slug) => {
      scores[slug] = 0;
      return scores;
    },
    {} as Record<PathSlug, number>,
  );
}

export function scoreQuiz(answers: Record<string, string>): {
  matchedPath: PathSlug;
  runnerUpPaths: PathSlug[];
  scores: Record<PathSlug, number>;
} {
  const scores = emptyScores();

  for (const question of QUIZ_QUESTIONS) {
    const optionId = answers[question.id];
    const option = question.options.find((item) => item.id === optionId);
    if (!option) continue;
    for (const [slug, value] of Object.entries(option.scores)) {
      scores[slug as PathSlug] += value ?? 0;
    }
  }

  const ranked = [...PATH_SLUGS].sort((a, b) => {
    if (scores[b] !== scores[a]) return scores[b] - scores[a];
    return PATH_SLUGS.indexOf(a) - PATH_SLUGS.indexOf(b);
  });

  return {
    matchedPath: ranked[0],
    runnerUpPaths: ranked.slice(1, 3),
    scores,
  };
}
