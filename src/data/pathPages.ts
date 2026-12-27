export type PathPageSlug =
  | "help-desk"
  | "networking"
  | "cloud"
  | "cybersecurity"
  | "medical-coding"
  | "data-center"
  | "telecom"
  | "health-it"
  | "data-entry"
  | "web-design";

export interface PathPageFact {
  value: string;
  label: string;
}

export interface PathPageStep {
  title: string;
  text: string;
}

export interface PathPageRelated {
  slug: PathPageSlug;
  name: string;
  like: string;
  pic: string;
}

export interface PathPage {
  slug: PathPageSlug;
  quizSlug: string | null;
  name: string;
  color: string;
  pic: string;
  intro: string;
  facts: PathPageFact[];
  gameTitle: string;
  gamePrompt: string;
  gameRight: number;
  gameMessages: string[];
  day: PathPageStep[];
  likes: string[];
  nots: string[];
  steps: PathPageStep[];
  grad: string;
  career: string;
  titles: string[];
  payIntro: string;
  payHalf: string;
  payRange: string;
  paySource: string;
  payAria: string;
  payScale: string[];
  barLeft: number;
  barWidth: number;
  medianLeft: number;
  related: PathPageRelated[];
}

export const PATH_PAGE_SLUGS: PathPageSlug[] = [
  "help-desk",
  "networking",
  "cloud",
  "cybersecurity",
  "medical-coding",
  "data-center",
  "telecom",
  "health-it",
  "data-entry",
  "web-design",
];

export const QUIZ_SLUG_TO_PATH_PAGE: Record<string, PathPageSlug> = {
  "help-desk": "help-desk",
  networking: "networking",
  cloud: "cloud",
  cybersecurity: "cybersecurity",
  "medical-billing-and-coding": "medical-coding",
  "data-center-tech": "data-center",
  "telecom-and-voip": "telecom",
  "health-it": "health-it",
  "data-entry": "data-entry",
};

export const PATH_PAGES: PathPage[] = [
  {
    "slug": "help-desk",
    "quizSlug": "help-desk",
    "name": "Help desk",
    "color": "#f5bb52",
    "pic": "/art/j-help.svg",
    "intro": "You're the person people call when something stops working. You ask good questions, fix what you can and pass on the rest.",
    "facts": [
      {
        "value": "$61,860",
        "label": "median pay a year",
      },
      {
        "value": "48,700",
        "label": "openings a year in computer support",
      },
      {
        "value": "No degree?",
        "label": "A diploma plus certs can qualify you",
      },
    ],
    "gameTitle": "Try a help desk ticket",
    "gamePrompt": "This one just landed in your queue. What do you send back first?",
    "gameRight": 0,
    "gameMessages": [
      "Good call. You just learned whether it's the whole connection or one website. That one question can save 20 minutes.",
      "It might work, but Dana loses her open files and you still don't know the cause. Ask first, then restart.",
      "Dana's call is in 10 minutes. Check what you can fix from your desk before you send anyone.",
    ],
    "day": [
      {
        "title": "Answer tickets",
        "text": "Passwords, printers, slow laptops, email that will not send.",
      },
      {
        "title": "Set people up",
        "text": "Prepare laptops and accounts for new hires.",
      },
      {
        "title": "Track down causes",
        "text": "Test one thing at a time until the problem gives up.",
      },
      {
        "title": "Write it down",
        "text": "Leave notes so the next person fixes it faster.",
      },
    ],
    "likes": [
      "You stay calm when other people are stressed",
      "You like a different problem every hour",
      "You enjoy explaining things simply",
    ],
    "nots": [
      "You need long, quiet stretches to focus",
      "Repeat questions drain you",
    ],
    "steps": [
      {
        "title": "Learn the basics",
        "text": "Hardware, Windows, Wi-Fi and simple security. Free videos cover all of it.",
      },
      {
        "title": "Earn CompTIA A+",
        "text": "Two exams, 90 minutes each. Both have to be from the same version. They cost about $550 together in 2026.",
      },
      {
        "title": "Fix real things",
        "text": "Reinstall Windows on an old laptop. Help a relative with their Wi-Fi. Write down each fix like a ticket.",
      },
      {
        "title": "Apply before you feel ready",
        "text": "Schools, hospitals, banks and IT service companies all run help desks.",
      },
    ],
    "grad": "Campus IT desk or student tech jobs count as experience. Put them at the top of your resume.",
    "career": "Think of a time you calmed someone down or trained a new hire. Interviewers will ask for that story.",
    "titles": [
      "Help desk technician",
      "IT support specialist",
      "Desktop support",
      "Service desk analyst",
      "Field support technician",
    ],
    "payIntro": "Expect about 3% fewer computer support jobs by 2035, so treat this as a first stop. Openings still come up as people move on.",
    "payHalf": "Half earn more than $61,860",
    "payRange": "The lowest-paid 10% earn under $40,980. The top 10% earn over $100,540.",
    "paySource": "US pay for computer user support specialists. Source: Bureau of Labor Statistics, May 2025. New hires usually start below the median.",
    "payScale": [
      "$0",
      "$100,000",
      "$200,000",
    ],
    "barLeft": 20.5,
    "barWidth": 29.8,
    "medianLeft": 35.1,
    "related": [
      {
        "slug": "networking",
        "name": "Networking",
        "like": "You kept asking why the connection dropped.",
        "pic": "/art/j-net.svg",
      },
      {
        "slug": "cybersecurity",
        "name": "Cybersecurity",
        "like": "You were the one spotting the fake emails.",
        "pic": "/art/j-sec.svg",
      },
      {
        "slug": "cloud",
        "name": "Cloud",
        "like": "You automated the boring tickets.",
        "pic": "/art/j-cloud.svg",
      },
    ],
    "payAria": "Pay range from $40,980 to $100,540, with a median of $61,860",
  },
  {
    "slug": "networking",
    "quizSlug": "networking",
    "name": "Networking",
    "color": "#6f9bf5",
    "pic": "/art/j-net.svg",
    "intro": "You build and look after the roads that data travels on. When the Wi-Fi, phones or whole building goes quiet, you find out why.",
    "facts": [
      {
        "value": "$99,130",
        "label": "median pay a year",
      },
      {
        "value": "13,400",
        "label": "openings a year for network and systems admins",
      },
      {
        "value": "One exam",
        "label": "is all it takes to earn the CCNA",
      },
    ],
    "gameTitle": "Find the break",
    "gamePrompt": "Nobody on the second floor can get online. The first floor is fine. Which box do you check first?",
    "gameRight": 3,
    "gameMessages": [
      "If the internet connection were down, the first floor would be offline too. Look closer to the problem.",
      "The router feeds both floors, and one of them works. The trouble is further down the line.",
      "The first floor is online, so this switch is doing its job.",
      "Yes. The second floor switch is the only thing those people share that the first floor doesn't. Check its power, then its cable to the router.",
    ],
    "day": [
      {
        "title": "Watch the network",
        "text": "Spot slow links and failing gear before people notice.",
      },
      {
        "title": "Set up gear",
        "text": "Configure switches, routers, firewalls and Wi-Fi.",
      },
      {
        "title": "Trace problems",
        "text": "Follow the path one hop at a time until it breaks.",
      },
      {
        "title": "Plan changes",
        "text": "Do the risky work after hours, with a way to undo it.",
      },
    ],
    "likes": [
      "You want to know how everything connects",
      "You like diagrams and logic",
      "You can follow a problem step by step",
    ],
    "nots": [
      "Late-night maintenance is a dealbreaker",
      "You want to see people all day",
    ],
    "steps": [
      {
        "title": "Learn how data moves",
        "text": "IP addresses, switches, routers and DNS. Get comfortable with these before anything else.",
      },
      {
        "title": "Practice for free",
        "text": "Cisco Packet Tracer is a free simulator. Build a small office network, break it and fix it.",
      },
      {
        "title": "Earn the CCNA",
        "text": "One 120-minute exam, no prerequisites. A new version starts February 3, 2027, so study for the one you will sit.",
      },
      {
        "title": "Get in the door",
        "text": "Many people start in support or at a network operations center, then move up.",
      },
    ],
    "grad": "Take one class project you built in a simulator. Be ready to explain what broke and how you found it.",
    "career": "Construction, electrical and cable work count here. You already know how a building is wired.",
    "titles": [
      "Network technician",
      "NOC technician",
      "Junior network admin",
      "Network support specialist",
      "Field network engineer",
    ],
    "payIntro": "Expect about 4% fewer admin jobs by 2035. Learning cloud and security along the way keeps your options open.",
    "payHalf": "Half earn more than $99,130",
    "payRange": "The lowest-paid 10% earn under $62,640. The top 10% earn over $155,050.",
    "paySource": "US pay for network and systems administrators. Source: Bureau of Labor Statistics, May 2025. New hires usually start below the median.",
    "payScale": [
      "$0",
      "$100,000",
      "$200,000",
    ],
    "barLeft": 31.3,
    "barWidth": 46.2,
    "medianLeft": 39.5,
    "related": [
      {
        "slug": "cybersecurity",
        "name": "Cybersecurity",
        "like": "You already know what normal traffic looks like.",
        "pic": "/art/j-sec.svg",
      },
      {
        "slug": "cloud",
        "name": "Cloud",
        "like": "Same ideas, but the network lives online.",
        "pic": "/art/j-cloud.svg",
      },
      {
        "slug": "help-desk",
        "name": "Help desk",
        "like": "A good first stop if you are brand new.",
        "pic": "/art/j-help.svg",
      },
    ],
    "payAria": "Pay range from $62,640 to $155,050, with a median of $99,130",
  },
  {
    "slug": "cloud",
    "quizSlug": "cloud",
    "name": "Cloud",
    "color": "#bba6f5",
    "pic": "/art/j-cloud.svg",
    "intro": "You run websites, apps and storage on computers you'll never touch. You build it, automate it and keep the bill under control.",
    "facts": [
      {
        "value": "$99,130",
        "label": "median pay for the closest job group",
      },
      {
        "value": "Second job",
        "label": "is when many people get here",
      },
      {
        "value": "No experience",
        "label": "needed for the first AWS cert",
      },
    ],
    "gameTitle": "Cut the bill",
    "gamePrompt": "The monthly cloud bill jumped from $119 to $336. Which line do you look into first?",
    "gameRight": 2,
    "gameMessages": [
      "Up $2. That's normal for a site with a little more traffic.",
      "No change since last month. Nothing to see here.",
      "Found it. Somebody started a test server and forgot about it. Check with the owner, switch it off and set a billing alert.",
      "Up $3. Worth watching, but it doesn't explain the jump.",
    ],
    "day": [
      {
        "title": "Build systems",
        "text": "Set up servers, storage and databases online.",
      },
      {
        "title": "Automate it",
        "text": "Write short scripts so nobody repeats the same clicks.",
      },
      {
        "title": "Watch cost and uptime",
        "text": "Keep things running without paying for waste.",
      },
      {
        "title": "Help developers",
        "text": "Give them a safe place to launch their code.",
      },
    ],
    "likes": [
      "You like building things that run themselves",
      "You are happy to learn a little code",
      "You enjoy finding a simpler way",
    ],
    "nots": [
      "You want hands-on hardware",
      "Constant change wears you out",
    ],
    "steps": [
      {
        "title": "Learn Linux and networking",
        "text": "Cloud is built on both. Skip them and everything else feels like magic words.",
      },
      {
        "title": "Earn AWS Cloud Practitioner",
        "text": "A beginner exam: 65 questions in 90 minutes, no experience needed. It shows you speak the language.",
      },
      {
        "title": "Put something online",
        "text": "Host your own small site. Set a billing alert first so a mistake stays cheap.",
      },
      {
        "title": "Go deeper",
        "text": "AWS Solutions Architect Associate comes next. AWS suggests about a year of hands-on practice first.",
      },
    ],
    "grad": "Put one small project online. A working link says more than a list of courses.",
    "career": "Plan on two hops. Support or networking first, then cloud, is a common way in.",
    "titles": [
      "Cloud support associate",
      "Junior cloud engineer",
      "Cloud operations technician",
      "Systems administrator",
      "Junior DevOps engineer",
    ],
    "payIntro": "The government does not count cloud jobs on their own, so there is no official pay or growth number. Check local job posts too.",
    "payHalf": "Half earn more than $99,130",
    "payRange": "The lowest-paid 10% earn under $62,640. The top 10% earn over $155,050.",
    "paySource": "US pay for network and systems administrators, the closest match. Source: Bureau of Labor Statistics, May 2025. New hires usually start below the median.",
    "payScale": [
      "$0",
      "$100,000",
      "$200,000",
    ],
    "barLeft": 31.3,
    "barWidth": 46.2,
    "medianLeft": 39.5,
    "related": [
      {
        "slug": "networking",
        "name": "Networking",
        "like": "The best foundation for cloud work.",
        "pic": "/art/j-net.svg",
      },
      {
        "slug": "cybersecurity",
        "name": "Cybersecurity",
        "like": "Someone has to lock all of this down.",
        "pic": "/art/j-sec.svg",
      },
      {
        "slug": "help-desk",
        "name": "Help desk",
        "like": "The easiest door into a company that uses cloud.",
        "pic": "/art/j-help.svg",
      },
    ],
    "payAria": "Pay range from $62,640 to $155,050, with a median of $99,130",
  },
  {
    "slug": "cybersecurity",
    "quizSlug": "cybersecurity",
    "name": "Cybersecurity",
    "color": "#40dfc0",
    "pic": "/art/j-sec.svg",
    "intro": "You protect people and their data. You look for what seems off, work out what happened and close the door behind it.",
    "facts": [
      {
        "value": "$129,180",
        "label": "median pay a year",
      },
      {
        "value": "21% more",
        "label": "jobs expected by 2035",
      },
      {
        "value": "IT first",
        "label": "is how many analysts get here",
      },
    ],
    "gameTitle": "Spot the fake",
    "gamePrompt": "An employee forwards you this email. Tap the part that gives it away.",
    "gameRight": 0,
    "gameMessages": [
      "That's the giveaway. The name says Payroll, but the address isn't the company's and it uses number ones in place of the letter L.",
      "Using a real name proves nothing. Names are easy to find online.",
      "Good eye. Rushing people is a classic trick, but real deadlines exist too. One other part of this email settles it.",
      "A signature is just typed text. Anyone can copy one.",
    ],
    "day": [
      {
        "title": "Check alerts",
        "text": "Decide which warnings are real and which are noise.",
      },
      {
        "title": "Investigate",
        "text": "Read logs and piece together what happened.",
      },
      {
        "title": "Fix weak spots",
        "text": "Find old software and open doors before someone else does.",
      },
      {
        "title": "Teach people",
        "text": "Help coworkers spot scams without shaming them.",
      },
    ],
    "likes": [
      "You notice what other people miss",
      "You like investigating",
      "You can keep a secret and follow rules",
    ],
    "nots": [
      "You want a quick way in with no IT background",
      "On-call alerts would ruin your week",
    ],
    "steps": [
      {
        "title": "Learn IT first",
        "text": "You cannot protect a network you do not understand. Start with basic support and networking.",
      },
      {
        "title": "Earn a starter cert",
        "text": "ISC2 Certified in Cybersecurity needs no experience. CompTIA Security+ is the one many job posts name.",
      },
      {
        "title": "Build a home lab",
        "text": "Wazuh is a free security monitoring tool. Set it up, trigger an alert and write up what you saw.",
      },
      {
        "title": "Move over from IT",
        "text": "Many analysts come from network and systems admin jobs. Volunteer for the security tasks on your team.",
      },
    ],
    "grad": "Search for junior analyst, compliance and IT audit roles. They value clear writing and research.",
    "career": "Police, military, banking, fraud and compliance work all transfer. So does knowing HIPAA.",
    "titles": [
      "Junior security analyst",
      "SOC analyst, tier 1",
      "IT compliance analyst",
      "Security operations technician",
      "Identity access analyst",
    ],
    "payIntro": "Growth is much faster than average, but it is competitive at the entry level. Employers usually want some IT experience first.",
    "payHalf": "Half earn more than $129,180",
    "payRange": "The lowest-paid 10% earn under $75,090. The top 10% earn over $199,850.",
    "paySource": "US pay for information security analysts. Source: Bureau of Labor Statistics, May 2025. New hires usually start below the median.",
    "payScale": [
      "$0",
      "$100,000",
      "$200,000",
    ],
    "barLeft": 37.5,
    "barWidth": 62.4,
    "medianLeft": 43.4,
    "related": [
      {
        "slug": "networking",
        "name": "Networking",
        "like": "Where many security analysts start.",
        "pic": "/art/j-net.svg",
      },
      {
        "slug": "help-desk",
        "name": "Help desk",
        "like": "See real threats from the front line.",
        "pic": "/art/j-help.svg",
      },
      {
        "slug": "cloud",
        "name": "Cloud",
        "like": "Cloud security needs people who know both.",
        "pic": "/art/j-cloud.svg",
      },
    ],
    "payAria": "Pay range from $75,090 to $199,850, with a median of $129,180",
  },
  {
    "slug": "medical-coding",
    "quizSlug": "medical-billing-and-coding",
    "name": "Medical coding",
    "color": "#ff93b4",
    "pic": "/art/j-code.svg",
    "intro": "Every doctor visit becomes a set of codes so it can be billed and tracked. You read the notes and pick the right ones.",
    "facts": [
      {
        "value": "$51,140",
        "label": "median pay a year",
      },
      {
        "value": "8% more",
        "label": "jobs expected by 2035",
      },
      {
        "value": "No degree",
        "label": "needed to sit the entry exams",
      },
    ],
    "gameTitle": "Pick the code",
    "gamePrompt": "Read the note, then choose the code that matches every detail.",
    "gameRight": 2,
    "gameMessages": [
      "Check the note again. It says right wrist, and this code is for the left. A mix-up like that gets a claim denied.",
      "Right wrist, but this one is for a follow-up. The note says it is the first visit.",
      "Right side, right bone, first visit, skin not broken. Every letter and number in that code means something.",
    ],
    "day": [
      {
        "title": "Read the chart",
        "text": "Work out what was wrong and what was done.",
      },
      {
        "title": "Choose the codes",
        "text": "Look up each one and check the rules.",
      },
      {
        "title": "Ask when unsure",
        "text": "Go back to the doctor when a note is missing something.",
      },
      {
        "title": "Fix denials",
        "text": "Find out why insurance said no and correct it.",
      },
    ],
    "likes": [
      "You catch small mistakes",
      "You like quiet, focused work",
      "You are curious about medicine",
    ],
    "nots": [
      "You want to work with patients",
      "Strict rules frustrate you",
    ],
    "steps": [
      {
        "title": "Learn the language",
        "text": "Medical terms and basic anatomy come first. Community colleges and online programs both teach them.",
      },
      {
        "title": "Pass an entry exam",
        "text": "The CCA asks for a high school diploma. The CPC is 100 questions in 4 hours.",
      },
      {
        "title": "Work as an apprentice",
        "text": "Pass the CPC with no experience and you are a CPC-A. The A comes off after two years of verified experience.",
      },
      {
        "title": "Get a foot in the door",
        "text": "Billing, front desk and records jobs at clinics put you near the coding team.",
      },
    ],
    "grad": "Biology, health science and English majors do well here. Say that you read closely and follow rules.",
    "career": "Worked a front desk, a pharmacy counter or insurance claims? You already know half the words.",
    "titles": [
      "Medical coder",
      "Coding apprentice, CPC-A",
      "Medical records specialist",
      "Billing specialist",
      "Claims specialist",
    ],
    "payIntro": "Jobs are growing much faster than average, with about 14,000 openings a year.",
    "payHalf": "Half earn more than $51,140",
    "payRange": "The lowest-paid 10% earn under $37,000. The top 10% earn over $81,150.",
    "paySource": "US pay for medical records specialists, the group that includes coders. Source: Bureau of Labor Statistics, May 2025. New hires usually start below the median.",
    "payScale": [
      "$0",
      "$100,000",
      "$200,000",
    ],
    "barLeft": 18.5,
    "barWidth": 22.1,
    "medianLeft": 32.0,
    "related": [
      {
        "slug": "health-it",
        "name": "Health IT",
        "like": "Move from the codes to the systems behind them.",
        "pic": "/art/j-hit.svg",
      },
      {
        "slug": "data-entry",
        "name": "Data entry",
        "like": "A way to get near medical records first.",
        "pic": "/art/j-entry.svg",
      },
      {
        "slug": "cybersecurity",
        "name": "Cybersecurity",
        "like": "Patient data needs protecting.",
        "pic": "/art/j-sec.svg",
      },
    ],
    "payAria": "Pay range from $37,000 to $81,150, with a median of $51,140",
  },
  {
    "slug": "data-center",
    "quizSlug": "data-center-tech",
    "name": "Data center tech",
    "color": "#f5bb52",
    "pic": "/art/j-dc.svg",
    "intro": "The cloud is a real building full of machines. You install them, cable them and swap the parts that fail.",
    "facts": [
      {
        "value": "$61,860",
        "label": "median pay for the closest job group",
      },
      {
        "value": "On your feet",
        "label": "is how you spend most of the shift",
      },
      {
        "value": "No degree?",
        "label": "Many of these jobs do not ask for one",
      },
    ],
    "gameTitle": "Pull the right drive",
    "gamePrompt": "The ticket says replace the drive in WEB-03, slot 2. The warning light is on slot 1. What do you do?",
    "gameRight": 2,
    "gameMessages": [
      "Slot 2 may be the only healthy copy of the data. Pull it and the whole server could go down.",
      "The light is probably right, but probably is not good enough. Confirm before you touch anything.",
      "Exactly. When the ticket and the hardware disagree, stop and ask. Two minutes now can save a very long night.",
    ],
    "day": [
      {
        "title": "Rack and cable",
        "text": "Mount new servers and run cables neatly.",
      },
      {
        "title": "Swap parts",
        "text": "Replace failed drives, memory and power supplies.",
      },
      {
        "title": "Walk the floor",
        "text": "Look for warning lights, heat and leaks.",
      },
      {
        "title": "Follow the ticket",
        "text": "Check the label twice, then write down what you did.",
      },
    ],
    "likes": [
      "You like working with your hands",
      "You are careful around expensive gear",
      "You would rather move than sit",
    ],
    "nots": [
      "Loud rooms or lifting are a problem for you",
      "Nights and weekends will not work",
    ],
    "steps": [
      {
        "title": "Learn the hardware",
        "text": "Take apart an old computer. Learn what each part does and put it back together.",
      },
      {
        "title": "Earn CompTIA A+",
        "text": "It covers hardware and basic networking. CompTIA Server+ is a good next step.",
      },
      {
        "title": "Practice clean cabling",
        "text": "Make a few network cables, label both ends and test them. Take photos for your portfolio.",
      },
      {
        "title": "Apply near the buildings",
        "text": "Search by city. Contract and night shift roles are common ways in.",
      },
    ],
    "grad": "Any lab, theater tech or campus IT work shows you can handle equipment. Lead with it.",
    "career": "Electrical, HVAC, warehouse and military maintenance work all fit. Talk about safety and checklists.",
    "titles": [
      "Data center technician",
      "Data center operations tech",
      "Smart hands technician",
      "Server technician",
      "Cabling technician",
    ],
    "payIntro": "The government does not count data center techs on their own, so there is no official pay or growth number. Check job posts in your city.",
    "payHalf": "Half earn more than $61,860",
    "payRange": "The lowest-paid 10% earn under $40,980. The top 10% earn over $100,540.",
    "paySource": "US pay for computer user support specialists, the closest match. Source: Bureau of Labor Statistics, May 2025. New hires usually start below the median.",
    "payScale": [
      "$0",
      "$100,000",
      "$200,000",
    ],
    "barLeft": 20.5,
    "barWidth": 29.8,
    "medianLeft": 35.1,
    "related": [
      {
        "slug": "networking",
        "name": "Networking",
        "like": "You already run the cables. Learn what flows through them.",
        "pic": "/art/j-net.svg",
      },
      {
        "slug": "cloud",
        "name": "Cloud",
        "like": "Run the same machines from a keyboard.",
        "pic": "/art/j-cloud.svg",
      },
      {
        "slug": "telecom",
        "name": "Telecom and VoIP",
        "like": "More hands-on work, out in the field.",
        "pic": "/art/j-tel.svg",
      },
    ],
    "payAria": "Pay range from $40,980 to $100,540, with a median of $61,860",
  },
  {
    "slug": "telecom",
    "quizSlug": "telecom-and-voip",
    "name": "Telecom and VoIP",
    "color": "#66c6ee",
    "pic": "/art/j-tel.svg",
    "intro": "You keep calls working, from one desk phone to a whole call center. Most phones now run on the network, so you learn both.",
    "facts": [
      {
        "value": "$66,200",
        "label": "median pay a year",
      },
      {
        "value": "20,300",
        "label": "openings a year",
      },
      {
        "value": "Diploma",
        "label": "is usually enough to start",
      },
    ],
    "gameTitle": "Fix the dead phone",
    "gamePrompt": "These phones get their power through the network cable. Desk 4 went dark. Desk 5 is fine. What do you try first?",
    "gameRight": 0,
    "gameMessages": [
      "Smart. If it lights up at desk 5, the phone is good and the problem is the cable, jack or switch port. One move cut the problem in half.",
      "That could work, but if the jack is bad, the new phone will be dead too. Test before you replace.",
      "Desk 5 is on the same system and works. Restarting everything would drop everyone else’s calls.",
    ],
    "day": [
      {
        "title": "Set up phones",
        "text": "Add users, extensions and voicemail.",
      },
      {
        "title": "Trace bad calls",
        "text": "Find out why the audio is choppy or one-sided.",
      },
      {
        "title": "Visit sites",
        "text": "Test jacks, cables and equipment in person.",
      },
      {
        "title": "Plan moves",
        "text": "Get the phones ready before an office opens.",
      },
    ],
    "likes": [
      "You like fixing things people use all day",
      "You enjoy going to different places",
      "You want a trade and a tech job in one",
    ],
    "nots": [
      "You do not want to drive or climb a ladder",
      "You want to work from home",
    ],
    "steps": [
      {
        "title": "Learn how calls travel",
        "text": "Start with basic networking. Voice is just data that cannot arrive late.",
      },
      {
        "title": "Set up a free phone system",
        "text": "Asterisk is free software. Run it on an old computer and call yourself between two phones.",
      },
      {
        "title": "Pick a cert",
        "text": "CompTIA Network+ or the CCNA covers the network side. Phone vendors have their own training too.",
      },
      {
        "title": "Start in the field",
        "text": "Installer jobs often train you. A clean driving record helps.",
      },
    ],
    "grad": "Few new grads apply for these jobs. Mention any networking class and that you are happy to travel.",
    "career": "Cable, alarm, electrical and call center work all count. You know the wiring or you know the callers.",
    "titles": [
      "VoIP technician",
      "Telecom technician",
      "Field service technician",
      "Unified communications analyst",
      "Voice engineer, junior",
    ],
    "payIntro": "Expect about 3% fewer jobs by 2035 as old phone lines go away. Learning the network side keeps you useful.",
    "payHalf": "Half earn more than $66,200",
    "payRange": "The lowest-paid 10% earn under $44,770. The top 10% earn over $100,730.",
    "paySource": "US pay for telecommunications technicians. Source: Bureau of Labor Statistics, May 2025. New hires usually start below the median.",
    "payScale": [
      "$0",
      "$100,000",
      "$200,000",
    ],
    "barLeft": 22.4,
    "barWidth": 28.0,
    "medianLeft": 38.3,
    "related": [
      {
        "slug": "networking",
        "name": "Networking",
        "like": "Phones already live on the network.",
        "pic": "/art/j-net.svg",
      },
      {
        "slug": "help-desk",
        "name": "Help desk",
        "like": "You know how to talk to frustrated callers.",
        "pic": "/art/j-help.svg",
      },
      {
        "slug": "data-center",
        "name": "Data center tech",
        "like": "More hardware, less driving.",
        "pic": "/art/j-dc.svg",
      },
    ],
    "payAria": "Pay range from $44,770 to $100,730, with a median of $66,200",
  },
  {
    "slug": "health-it",
    "quizSlug": "health-it",
    "name": "Health IT",
    "color": "#80d58e",
    "pic": "/art/j-hit.svg",
    "intro": "Hospitals run on software: charts, lab results, schedules. You keep it working and help nurses and doctors use it.",
    "facts": [
      {
        "value": "$68,020",
        "label": "median pay a year",
      },
      {
        "value": "16% more",
        "label": "jobs expected by 2035",
      },
      {
        "value": "Two-year degree",
        "label": "is the usual starting point",
      },
    ],
    "gameTitle": "Find the missing results",
    "gamePrompt": "After last night’s update, nurses can’t see lab results. Everyone else can. Where do you look first?",
    "gameRight": 1,
    "gameMessages": [
      "The lab is fine. Doctors can already see the results it sent.",
      "Yes. One whole group lost access and nobody else did. The update probably changed what nurses are allowed to see.",
      "If it were one computer, the other nurses would be fine. This follows the job, not the machine.",
    ],
    "day": [
      {
        "title": "Help staff",
        "text": "Answer questions from people in the middle of patient care.",
      },
      {
        "title": "Set up access",
        "text": "Make sure each role sees what it needs and nothing more.",
      },
      {
        "title": "Test updates",
        "text": "Try changes before they reach a busy hospital.",
      },
      {
        "title": "Pull reports",
        "text": "Turn records into numbers a clinic can use.",
      },
    ],
    "likes": [
      "You want tech work that helps patients",
      "You can explain software without jargon",
      "You take privacy seriously",
    ],
    "nots": [
      "You want to skip school completely",
      "You dislike slow, careful change",
    ],
    "steps": [
      {
        "title": "Learn both sides",
        "text": "Pick up medical terms and basic IT. If you already have one, focus on the other.",
      },
      {
        "title": "Choose a degree route",
        "text": "The RHIT exam needs an associate degree from an accredited health information program. An IT degree can work too.",
      },
      {
        "title": "Get inside a hospital",
        "text": "Help desk, records and registration jobs all use the same systems.",
      },
      {
        "title": "Ask for system training",
        "text": "Epic and other record systems usually train you through your employer. That training is worth a lot.",
      },
    ],
    "grad": "Health, biology, IT and information systems degrees all fit. Look for analyst trainee programs.",
    "career": "Nurses, medical assistants and front desk staff have an edge. You already know how the day really runs.",
    "titles": [
      "Health IT specialist",
      "Clinical applications analyst",
      "EHR support specialist",
      "Health information technician",
      "Epic analyst trainee",
    ],
    "payIntro": "One of the faster growing jobs here, but a small field: about 3,000 openings a year.",
    "payHalf": "Half earn more than $68,020",
    "payRange": "The lowest-paid 10% earn under $39,830. The top 10% earn over $117,420.",
    "paySource": "US pay for health information technologists and medical registrars. Source: Bureau of Labor Statistics, May 2025. New hires usually start below the median.",
    "payScale": [
      "$0",
      "$100,000",
      "$200,000",
    ],
    "barLeft": 19.9,
    "barWidth": 38.8,
    "medianLeft": 36.3,
    "related": [
      {
        "slug": "medical-coding",
        "name": "Medical coding",
        "like": "A quicker way into healthcare records.",
        "pic": "/art/j-code.svg",
      },
      {
        "slug": "cybersecurity",
        "name": "Cybersecurity",
        "like": "Hospitals need people who protect data.",
        "pic": "/art/j-sec.svg",
      },
      {
        "slug": "help-desk",
        "name": "Help desk",
        "like": "Hospital help desks are a common first step.",
        "pic": "/art/j-help.svg",
      },
    ],
    "payAria": "Pay range from $39,830 to $117,420, with a median of $68,020",
  },
  {
    "slug": "data-entry",
    "quizSlug": "data-entry",
    "name": "Data entry",
    "color": "#ffa06a",
    "pic": "/art/j-entry.svg",
    "intro": "You move information into a system quickly and without mistakes. It is easy to start, and best used as a step to something else.",
    "facts": [
      {
        "value": "$41,340",
        "label": "median pay a year",
      },
      {
        "value": "26% fewer",
        "label": "jobs expected by 2035",
      },
      {
        "value": "Short training",
        "label": "is all most jobs need",
      },
    ],
    "gameTitle": "Catch the mistake",
    "gamePrompt": "The paper form is on the left. What got typed is on the right. Tap the row that does not match.",
    "gameRight": 3,
    "gameMessages": [
      "These match. Keep going.",
      "Same date on both sides. Look for numbers that swapped places.",
      "Every digit lines up here.",
      "Sharp eyes. 71105 became 71150. One swapped digit and the mail goes to the wrong place.",
    ],
    "day": [
      {
        "title": "Enter records",
        "text": "Forms, invoices, orders and survey answers.",
      },
      {
        "title": "Check your work",
        "text": "Compare what you typed with the source.",
      },
      {
        "title": "Clean up lists",
        "text": "Remove duplicates and fix odd formats.",
      },
      {
        "title": "Flag problems",
        "text": "Ask about anything missing or unreadable.",
      },
    ],
    "likes": [
      "You type fast and stay accurate",
      "You like clear, steady tasks",
      "You need a first office job",
    ],
    "nots": [
      "You want a job to grow into for years",
      "Repeating the same task wears you out",
    ],
    "steps": [
      {
        "title": "Get fast and accurate",
        "text": "Practice typing for free online. Accuracy matters more than speed.",
      },
      {
        "title": "Learn spreadsheets well",
        "text": "Sorting, filters and simple formulas put you ahead of other applicants.",
      },
      {
        "title": "Watch out for scams",
        "text": "Fake remote jobs are common here. A real employer never asks you to pay or cash a check.",
      },
      {
        "title": "Plan the next hop early",
        "text": "Use the job to learn how records work, then move toward medical coding, health IT or support.",
      },
    ],
    "grad": "Treat it as a paid way in. Choose a hospital, bank or city office where you can move up.",
    "career": "Good if you need office experience soon. Start on a cert while you work.",
    "titles": [
      "Data entry clerk",
      "Records clerk",
      "Order entry specialist",
      "Medical records clerk",
      "Data quality assistant",
    ],
    "payIntro": "This is the one path here that is shrinking fast, because software does more of the typing. Go in with a plan to move on.",
    "payHalf": "Half earn more than $41,340",
    "payRange": "The lowest-paid 10% earn under $28,250. The top 10% earn over $55,330.",
    "paySource": "US pay for data entry keyers. Source: Bureau of Labor Statistics. The median is from May 2025. The range is from May 2023. New hires usually start below the median.",
    "payScale": [
      "$0",
      "$100,000",
      "$200,000",
    ],
    "barLeft": 14.1,
    "barWidth": 13.5,
    "medianLeft": 48.3,
    "related": [
      {
        "slug": "medical-coding",
        "name": "Medical coding",
        "like": "Same careful eye, growing field.",
        "pic": "/art/j-code.svg",
      },
      {
        "slug": "health-it",
        "name": "Health IT",
        "like": "Work on the systems that hold the records.",
        "pic": "/art/j-hit.svg",
      },
      {
        "slug": "help-desk",
        "name": "Help desk",
        "like": "Turn office experience into IT experience.",
        "pic": "/art/j-help.svg",
      },
    ],
    "payAria": "Pay range from $28,250 to $55,330, with a median of $41,340",
  },
  {
    "slug": "web-design",
    "quizSlug": null,
    "name": "Web design",
    "color": "#bba6f5",
    "pic": "/art/j-web.svg",
    "intro": "You decide how a site looks and how it feels to use. Then you test it with real people and make it simpler.",
    "facts": [
      {
        "value": "$104,000",
        "label": "median pay a year",
      },
      {
        "value": "6% more",
        "label": "jobs expected by 2035",
      },
      {
        "value": "Portfolio",
        "label": "is what gets you the interview",
      },
    ],
    "gameTitle": "Choose the button",
    "gamePrompt": "A restaurant wants more online bookings. Which button works for the most people?",
    "gameRight": 2,
    "gameMessages": [
      "It looks soft and modern, but many people can’t read pale gray on white. In sunlight, almost nobody can.",
      "Click here for what? It is also tiny, which makes it hard to tap on a phone.",
      "Dark text on a bright color, big enough for a thumb, and it says exactly what happens next.",
    ],
    "day": [
      {
        "title": "Sketch ideas",
        "text": "Try several layouts before picking one.",
      },
      {
        "title": "Build pages",
        "text": "Turn the design into something that works on a phone.",
      },
      {
        "title": "Watch people use it",
        "text": "Notice where they get stuck.",
      },
      {
        "title": "Explain choices",
        "text": "Tell a client why simple works better.",
      },
    ],
    "likes": [
      "You notice when a page feels wrong",
      "You like making things people see",
      "You can take feedback",
    ],
    "nots": [
      "You want one right answer",
      "You don’t like changing work you finished",
    ],
    "steps": [
      {
        "title": "Learn the building blocks",
        "text": "HTML and CSS first. Both are free to learn and you only need a browser.",
      },
      {
        "title": "Learn a design tool",
        "text": "Figma has a free plan. Copy a page you like to see how it is put together, then design your own.",
      },
      {
        "title": "Make three real projects",
        "text": "A local shop, a club, a friend’s business. Show the before, the after and why.",
      },
      {
        "title": "Put your portfolio online",
        "text": "Three good projects beat ten rushed ones. Apply to agencies, schools and small companies.",
      },
    ],
    "grad": "Art, English, marketing and psychology majors all fit. Turn one class project into a case study.",
    "career": "Print, retail display and marketing work transfer well. Redesign something from your old industry.",
    "titles": [
      "Junior web designer",
      "UI designer",
      "Web content specialist",
      "Front-end developer, junior",
      "Digital designer",
    ],
    "payIntro": "Banks and tech companies pay the most, which pulls this number up. Agencies and small businesses usually pay less.",
    "payHalf": "Half earn more than $104,000",
    "payRange": "The lowest-paid 10% earn under $53,750. The top 10% earn over $201,550.",
    "paySource": "US pay for web and digital interface designers. Source: Bureau of Labor Statistics, May 2025. New hires usually start below the median.",
    "payScale": [
      "$0",
      "$120,000",
      "$240,000",
    ],
    "barLeft": 22.4,
    "barWidth": 61.6,
    "medianLeft": 34.0,
    "related": [
      {
        "slug": "cloud",
        "name": "Cloud",
        "like": "Learn where websites live and how they stay up.",
        "pic": "/art/j-cloud.svg",
      },
      {
        "slug": "help-desk",
        "name": "Help desk",
        "like": "You are good at seeing where people get stuck.",
        "pic": "/art/j-help.svg",
      },
      {
        "slug": "cybersecurity",
        "name": "Cybersecurity",
        "like": "Safe sites start with careful builders.",
        "pic": "/art/j-sec.svg",
      },
    ],
    "payAria": "Pay range from $53,750 to $201,550, with a median of $104,000",
  },
];

export function isPathPageSlug(value: string): value is PathPageSlug {
  return (PATH_PAGE_SLUGS as readonly string[]).includes(value);
}

export function getPathPage(slug: string): PathPage | undefined {
  return PATH_PAGES.find((page) => page.slug === slug);
}

export function pathPageFromQuizSlug(slug: string): PathPageSlug | undefined {
  return QUIZ_SLUG_TO_PATH_PAGE[slug];
}
