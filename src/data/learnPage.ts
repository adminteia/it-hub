export type LearnTopic = "Hardware" | "Network" | "Cloud" | "Security";

export interface LearnLesson {
  id: string;
  name: string;
  topic: LearnTopic;
  minutes: number;
  description: string;
  pic: string;
  color: string;
}

export interface LearnCert {
  name: string;
  who: string;
  what: string;
}

export interface PacketStop {
  name: string;
  title: string;
  text: string;
}

export const LEARN_TABS = ["All", "Hardware", "Network", "Cloud", "Security"] as const;

export const PACKET_STOPS: PacketStop[] = [
  {
    name: "Laptop",
    title: "You press Enter",
    text: "Your laptop looks up the number behind the web address. Then it packs your request into a small packet.",
  },
  {
    name: "Switch",
    title: "The switch passes it on",
    text: "Every device in the building plugs into a switch. It reads the label and sends the packet toward the router.",
  },
  {
    name: "Router",
    title: "The router finds the way out",
    text: "This is the door to the outside world. The router checks its list and picks the next hop.",
  },
  {
    name: "Internet",
    title: "It hops across the internet",
    text: "The packet goes from router to router. Nobody planned the whole trip. Each stop only picks the next one.",
  },
  {
    name: "Website",
    title: "The website answers",
    text: "The server reads your request and sends the page back to you, one packet at a time.",
  },
];

export const LEARN_LESSONS: LearnLesson[] = [
  {
    id: "ip-address",
    name: "What an IP address does",
    topic: "Network",
    minutes: 6,
    description:
      "Read an address, tell home from public, and spot one that looks wrong.",
    pic: "/art/j-net.svg",
    color: "#6f9bf5",
  },
  {
    id: "computer-parts",
    name: "Name the parts in a computer",
    topic: "Hardware",
    minutes: 8,
    description:
      "Find the processor, memory, drive and power supply, and say what each one does.",
    pic: "/art/cs.svg",
    color: "#f5bb52",
  },
  {
    id: "fake-email",
    name: "Spot a fake email",
    topic: "Security",
    minutes: 5,
    description: "Check the sender, the link and the pressure before you click.",
    pic: "/art/j-sec.svg",
    color: "#40dfc0",
  },
  {
    id: "cloud-bill",
    name: "Read a cloud bill",
    topic: "Cloud",
    minutes: 6,
    description: "Find the line that jumped and switch off what nobody uses.",
    pic: "/art/j-cloud.svg",
    color: "#bba6f5",
  },
  {
    id: "network-cable",
    name: "Make and test a network cable",
    topic: "Hardware",
    minutes: 10,
    description: "Put the wires in order, crimp the end and prove it works.",
    pic: "/art/l-cable.svg",
    color: "#ff93b4",
  },
  {
    id: "slow-wifi",
    name: "Why the Wi-Fi is slow",
    topic: "Network",
    minutes: 7,
    description: "Tell a weak signal from a busy network and a bad connection.",
    pic: "/art/l-wifi.svg",
    color: "#66c6ee",
  },
  {
    id: "safe-login",
    name: "Set up a safe login",
    topic: "Security",
    minutes: 5,
    description:
      "Use a password manager and two-step sign-in, and explain why both matter.",
    pic: "/art/l-key.svg",
    color: "#ff93b4",
  },
  {
    id: "page-online",
    name: "Put a page online",
    topic: "Cloud",
    minutes: 12,
    description: "Publish a one-page site and send the link to a friend.",
    pic: "/art/j-web.svg",
    color: "#ffa06a",
  },
  {
    id: "back-up",
    name: "Back up a computer",
    topic: "Hardware",
    minutes: 7,
    description:
      "Keep a second copy somewhere else, then test that you can get it back.",
    pic: "/art/j-data.svg",
    color: "#80d58e",
  },
];

export const LEARN_CERTS: LearnCert[] = [
  {
    name: "CompTIA A+",
    who: "Best first cert for help desk",
    what: "Two exams, 90 minutes each, both from the same version. Covers hardware, Windows, basic networking and security.",
  },
  {
    name: "CCNA",
    who: "For networking",
    what: "One 120-minute exam with no prerequisites. A new version starts February 3, 2027, so match your study guide to your test date.",
  },
  {
    name: "AWS Cloud Practitioner",
    who: "For cloud beginners",
    what: "A 90-minute exam with 65 questions. No experience needed.",
  },
  {
    name: "ISC2 Certified in Cybersecurity",
    who: "For security beginners",
    what: "An entry-level exam with no work experience required. CompTIA Security+ is a common next step.",
  },
  {
    name: "CPC or CCA",
    who: "For medical coding",
    what: "The CCA asks for a high school diploma. Pass the CPC without experience and you start as an apprentice.",
  },
];

export const LEARN_JOB_TILES = [
  { slug: "help-desk", name: "Help desk", color: "#f5bb52", pic: "/art/j-help.svg" },
  { slug: "networking", name: "Networking", color: "#6f9bf5", pic: "/art/j-net.svg" },
  { slug: "cloud", name: "Cloud", color: "#bba6f5", pic: "/art/j-cloud.svg" },
  { slug: "cybersecurity", name: "Cybersecurity", color: "#40dfc0", pic: "/art/j-sec.svg" },
  { slug: "medical-coding", name: "Medical coding", color: "#ff93b4", pic: "/art/j-code.svg" },
  { slug: "data-center", name: "Data center tech", color: "#f5bb52", pic: "/art/j-dc.svg" },
  { slug: "telecom", name: "Telecom and VoIP", color: "#66c6ee", pic: "/art/j-tel.svg" },
  { slug: "health-it", name: "Health IT", color: "#80d58e", pic: "/art/j-hit.svg" },
  { slug: "data-entry", name: "Data entry", color: "#ffa06a", pic: "/art/j-entry.svg" },
  { slug: "web-design", name: "Web design", color: "#bba6f5", pic: "/art/j-web.svg" },
] as const;
