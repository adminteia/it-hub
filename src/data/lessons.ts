import { Lesson, LessonTrack } from "@/lib/types";

export const LESSON_TRACKS: LessonTrack[] = [
  "Foundations",
  "IT Support",
  "Networking",
  "Cloud & Security",
  "Hidden Gems",
];

export const lessons: Lesson[] = [
  {
    slug: "how-it-and-tech-roles-fit-together",
    pathSlugs: [
      "help-desk",
      "networking",
      "cloud",
      "cybersecurity",
      "medical-billing-and-coding",
      "data-center-tech",
      "telecom-and-voip",
      "health-it",
      "data-entry",
    ],
    title: "How IT and tech roles fit together",
    summary:
      "A plain-English map of help desk, networking, cloud, security, and software jobs so you can pick a first target instead of trying to learn everything.",
    track: "Foundations",
    readingMinutes: 8,
    sections: [
      {
        heading: "Tech is a set of jobs, not one job",
        paragraphs: [
          "When people say they want to “get into tech,” they often picture a single destination. In practice, tech is a group of jobs that keep computers, networks, apps, and data working for other people. You do not need to become a software engineer to start. Many career changers begin in support, operations, or junior infrastructure roles and move from there.",
          "A useful way to sort the field is by the problem each role solves. Support roles keep people productive. Networking roles keep devices talking to each other. Cloud roles run systems in someone else’s data center. Security roles reduce the chance that those systems get misused. Software roles build the tools everyone else uses.",
        ],
      },
      {
        heading: "The usual first jobs for career changers",
        paragraphs: [
          "Most people coming from healthcare, education, retail, the trades, or the military start closest to users. That is not a lesser path. It is where you learn how real organizations actually run technology.",
        ],
        bullets: [
          "Help desk or IT support: reset accounts, fix printers, walk someone through a laptop issue, and write down what happened.",
          "Desktop or field technician: set up machines, swap hardware, and keep an office or clinic running.",
          "NOC or junior network technician: watch alerts, check cables and Wi-Fi, and escalate when a site goes down.",
          "Junior cloud or sysadmin support: follow runbooks for user access, backups, and simple server tasks.",
          "Security operations support: watch alerts, collect evidence, and follow a playbook. This usually comes after some IT foundation.",
        ],
      },
      {
        heading: "How the roles hand work to each other",
        paragraphs: [
          "A ticket often starts with support. If the laptop cannot reach the internet, support checks the basics, then asks networking. If the app lives in Azure or AWS, cloud or the application team may own the fix. If the issue looks like a stolen password or malware, security gets involved. Understanding that handoff is more useful than memorizing every job title.",
          "Your first goal is to become reliable at one slice of this map. Once you can explain a problem clearly, document what you tried, and know when to escalate, you are already doing the work employers hire for.",
        ],
      },
      {
        heading: "How to pick a first target",
        paragraphs: [
          "Choose the role that matches the work you already do well. If you stay calm with frustrated people, start with support. If you like tracing a problem through a system, look at networking or operations. If you already handle sensitive records, security may fit later, after you understand the systems you would be protecting.",
          "Write down one target job title, three skills that job asks for, and one certification or lesson that builds those skills. That is a better plan than collecting every course you see online.",
        ],
      },
    ],
    takeaways: [
      "Tech hiring is about specific jobs, not a single “tech person” role.",
      "Support, networking, cloud, security, and software solve different problems and pass work to each other.",
      "A first IT job is a place to learn the real environment, not a consolation prize.",
      "Pick one target role and study toward the skills that role actually uses.",
    ],
    checklist: [
      "Name one job title you could apply for in the next 6–12 months.",
      "List three tasks that job does on a normal day.",
      "Match those tasks to support, networking, cloud, security, or software.",
      "Choose the next lesson or certification that builds those tasks.",
    ],
  },
  {
    slug: "translating-non-tech-experience",
    pathSlugs: [
      "help-desk",
      "medical-billing-and-coding",
      "health-it",
      "data-entry",
    ],
    title: "Translating non-tech experience into tech language",
    summary:
      "Turn the work you already do — tickets, schedules, documentation, customer conversations — into resume bullets and interview stories that IT hiring managers recognize.",
    track: "Foundations",
    readingMinutes: 9,
    sections: [
      {
        heading: "Hiring managers are looking for proof, not a new personality",
        paragraphs: [
          "Career changers often undersell themselves because their last job title was not “IT.” The useful question is not “Have I worked in tech?” It is “Have I solved problems, followed a process, documented what I did, and helped people under pressure?” Most non-tech jobs already include those habits.",
          "Your job is to translate. A nurse who triages patients is doing a version of ticket priority. A teacher who explains a hard idea is doing user support. A retail lead who restocks, counts cash, and calms a line is doing operations. The facts stay true. The wording changes so a hiring manager can see the match.",
        ],
      },
      {
        heading: "A simple translation formula",
        paragraphs: [
          "Take one real task from your current or past work and rewrite it with four parts: the situation, the action, the tool or process, and the result. Keep the numbers if you have them. Skip jargon you cannot explain.",
        ],
        bullets: [
          "Situation: who needed help, and what was going wrong?",
          "Action: what did you check, ask, or change?",
          "Process: did you follow a checklist, log the work, or escalate?",
          "Result: what got better — time, errors, wait time, or repeat issues?",
        ],
      },
      {
        heading: "Examples you can adapt",
        paragraphs: [
          "These are patterns, not scripts to copy word for word. Use your own numbers and tools.",
        ],
        bullets: [
          "Healthcare: “Documented symptoms, steps taken, and follow-up in the patient record” becomes “Wrote clear notes so the next person on shift could continue the work without starting over.”",
          "Education: “Explained a concept three ways until a student could do it alone” becomes “Walked users through a process in plain language and confirmed they could repeat it.”",
          "Retail or hospitality: “Handled a rush of complaints during a system outage” becomes “Stayed calm with frustrated customers, gathered the facts, and kept a queue moving.”",
          "Trades or military: “Followed a safety checklist before starting equipment” becomes “Used a standard procedure, confirmed the system was safe, and recorded the result.”",
        ],
      },
      {
        heading: "What not to do",
        paragraphs: [
          "Do not invent tools you have never used. If you have not touched Active Directory, do not put it on your resume. Do say that you are studying it, and show a lab, lesson, or home project if you have one.",
          "Do not hide your previous career. A hiring manager would rather hear how you handled a busy clinic or a classroom of 30 people than a vague claim that you are “passionate about technology.”",
        ],
      },
    ],
    takeaways: [
      "Your previous work already includes troubleshooting, documentation, and customer care.",
      "Translate tasks with situation, action, process, and result.",
      "Use real numbers and real tools. Do not invent experience.",
      "Keep your previous career visible. It is evidence, not a detour.",
    ],
    checklist: [
      "Pick three tasks from your current or last job.",
      "Rewrite each one with situation, action, process, and result.",
      "Circle any bullet that mentions a tool you cannot explain.",
      "Save the rewritten bullets for your resume and interview stories.",
    ],
  },
  {
    slug: "troubleshooting-and-ticketing-fundamentals",
    pathSlugs: [
      "help-desk",
      "networking",
      "data-center-tech",
      "health-it",
      "telecom-and-voip",
    ],
    title: "Troubleshooting and ticketing fundamentals",
    summary:
      "Learn the support loop employers expect: gather facts, try one change at a time, write a useful ticket, and escalate with enough detail that the next person can continue.",
    track: "IT Support",
    readingMinutes: 9,
    sections: [
      {
        heading: "Troubleshooting is a method, not a guess",
        paragraphs: [
          "Good support is not “try random fixes until something works.” It is a short loop: confirm the problem, ask what changed, check the simplest cause first, test one change, and write down the result. CompTIA and most IT teams teach a version of this because it keeps you from making the problem worse.",
          "Start with questions a user can answer. What were you trying to do? What did you see or hear? When did it start? Does it happen on another device or another network? Those answers usually beat a long lecture about hardware.",
        ],
      },
      {
        heading: "Check the cheap things first",
        paragraphs: [
          "Many “the computer is broken” tickets are power, cable, Wi-Fi, a full disk, or a stuck print queue. Checking those first is not lazy. It is how experienced technicians save time.",
        ],
        bullets: [
          "Is the device powered on, charged, and connected?",
          "Can the user sign in, and is the password or MFA prompt the real issue?",
          "Does the problem happen in one app, or across the whole machine?",
          "Can another person or device do the same task?",
          "Did anything change today — an update, a new cable, a moved desk?",
        ],
      },
      {
        heading: "A ticket is a handoff document",
        paragraphs: [
          "A ticket is not a diary. It is the note the next technician, or future you, will read when the user calls back. Write what the user reported, what you checked, what you changed, and what still needs to happen. Use the user’s words for the symptom, then add your technical notes.",
          "A weak note says “fixed printer.” A useful note says “User could not print to HP-3F. Queue was paused. Cleared two stuck jobs, sent a test page, user confirmed. Printer is online.”",
        ],
      },
      {
        heading: "Know when to escalate",
        paragraphs: [
          "Escalate when the issue is outside your access, when a change could affect many people, or when you have already tried the documented steps. Escalating is part of the job. Guessing with admin rights you do not have is not.",
          "When you escalate, include the ticket number, the symptom, the steps already tried, and any error messages. That is how you become the person other teams trust.",
        ],
      },
    ],
    takeaways: [
      "Confirm the problem and ask what changed before you start fixing.",
      "Check power, account, network, and recent changes first.",
      "Write tickets so the next person can continue without calling the user again.",
      "Escalate with facts when the issue is outside your access or scope.",
    ],
    checklist: [
      "Practice the five starter questions on a real household tech problem.",
      "Write a sample ticket with symptom, checks, change, and result.",
      "Note one issue you would escalate instead of guessing.",
      "Save that ticket format for interviews and your first help desk role.",
    ],
  },
  {
    slug: "networking-basics-in-plain-english",
    pathSlugs: ["networking", "telecom-and-voip", "help-desk"],
    title: "Networking basics in plain English",
    summary:
      "Understand IP addresses, DNS, Wi-Fi, and the path a request takes so you can troubleshoot “the internet is down” without memorizing the whole OSI model on day one.",
    track: "Networking",
    readingMinutes: 10,
    sections: [
      {
        heading: "A network is just devices agreeing how to talk",
        paragraphs: [
          "Your laptop, phone, printer, and the websites you use are all devices on networks. For them to talk, each device needs an address, a way to find other addresses, and a path to send the message. That is the core of networking. The rest is detail you can add as you go.",
          "At home, a router usually connects your local network to the internet. At work, switches, access points, and firewalls do the same job at a larger scale. You do not need to configure all of that on day one. You do need to know which piece is likely at fault.",
        ],
      },
      {
        heading: "The four ideas that unlock most beginner tickets",
        paragraphs: [
          "If you can explain these four ideas in your own words, you can already follow a Network+ study plan and handle a lot of first-line checks.",
        ],
        bullets: [
          "IP address: the device’s address on a network, like a street address for packets.",
          "Default gateway: the router your device uses to reach anything outside the local network.",
          "DNS: the phone book that turns a name like nxthop.io into an IP address.",
          "Wi-Fi vs. internet: you can be connected to Wi-Fi and still have no internet if the router, modem, or provider is down.",
        ],
      },
      {
        heading: "A simple “I cannot reach the site” check",
        paragraphs: [
          "Ask whether the problem is one site, one device, or everyone. If one person cannot open anything, check their Wi-Fi, IP address, and whether they can reach the gateway. If everyone can open some sites but not one app, DNS or that app’s service may be the issue. If the whole office is down, look at the router, circuit, or provider before you rebuild anyone’s laptop.",
          "On Windows, `ipconfig` shows the IP address, gateway, and DNS servers. On macOS, Network settings or `ifconfig` / `ipconfig getifaddr en0` can help. You do not need to be a command-line expert. You need to know what “normal” looks like on a working machine.",
        ],
      },
      {
        heading: "Where this leads next",
        paragraphs: [
          "Once these basics feel ordinary, Network+ is a reasonable next certification for people who want support, NOC, or junior network roles. Until then, practice explaining a home network out loud: device, Wi-Fi, router, DNS, website. If you can teach that path to a friend, you understand it.",
        ],
      },
    ],
    takeaways: [
      "Networking starts with addresses, a gateway, DNS, and a path off the local network.",
      "Wi-Fi connected does not always mean the internet is working.",
      "Ask whether the issue is one device, one site, or everyone.",
      "Learn to read a basic IP configuration before you chase advanced topics.",
    ],
    checklist: [
      "Find your device’s IP address, gateway, and DNS servers.",
      "Explain DNS to someone else in one or two sentences.",
      "Walk through a “cannot reach this site” check for one device vs. a whole office.",
      "Decide whether Network+ is a near-term goal or a later one.",
    ],
  },
  {
    slug: "cloud-and-security-essentials",
    pathSlugs: ["cloud", "cybersecurity"],
    title: "Cloud and security essentials",
    summary:
      "Get the shared vocabulary for cloud services, accounts, and basic security habits so later certifications like Security+, AZ-900, or Cloud Practitioner feel like a next step, not a new language.",
    track: "Cloud & Security",
    readingMinutes: 9,
    sections: [
      {
        heading: "Cloud means someone else runs the building",
        paragraphs: [
          "Cloud computing is renting computers, storage, and software from a provider such as Amazon Web Services or Microsoft Azure instead of keeping every server in your own closet. You still have to configure access, watch costs, and protect data. You just do not have to replace the hard drives yourself.",
          "Three service models show up on every fundamentals exam. IaaS is renting virtual machines and networks. PaaS is renting a platform where you deploy an app without managing the server. SaaS is using a finished app, like email or a ticketing tool, through a browser.",
        ],
      },
      {
        heading: "Security starts with identity, not movie-hacker tools",
        paragraphs: [
          "Most real incidents begin with a stolen password, a phishing email, or an account that has more access than it needs. Beginner security work is about reducing those openings: unique passwords, multifactor authentication, least privilege, updates, and backups.",
          "The CIA triad is the usual classroom summary. Confidentiality means only the right people can see the data. Integrity means the data has not been quietly changed. Availability means the system is there when people need it. A locked-down system that nobody can use has failed availability. An open system that leaks records has failed confidentiality.",
        ],
      },
      {
        heading: "Shared responsibility in one paragraph",
        paragraphs: [
          "Cloud providers secure the buildings, hardware, and core services. Customers still secure their accounts, data, devices, and who is allowed in. If you leave a storage bucket public or reuse an admin password, that is usually the customer’s side of the model. Fundamentals exams love this idea because it shows you understand that “it’s in the cloud” is not the same as “someone else handles security.”",
        ],
      },
      {
        heading: "What to practice before a security or cloud exam",
        paragraphs: [
          "Turn on MFA for your own email. Review which apps can access your accounts. Learn the difference between a user account and an admin account. If you can, create a free-tier cloud account and look at the billing dashboard so cost is not an abstract idea.",
          "Security+ is usually a later step, after you understand support and networking basics. AZ-900 and AWS Cloud Practitioner are lighter cloud overviews you can study earlier if a job posting mentions Azure or AWS.",
        ],
      },
    ],
    takeaways: [
      "Cloud is rented computing. You still own access, data, and cost decisions.",
      "IaaS, PaaS, and SaaS describe how much of the stack you manage.",
      "Most beginner security work is identity, MFA, least privilege, updates, and backups.",
      "Shared responsibility means the provider and the customer each own part of security.",
    ],
    checklist: [
      "Turn on multifactor authentication for your primary email.",
      "Explain IaaS, PaaS, and SaaS with one example of each.",
      "Name one task the cloud provider owns and one task the customer owns.",
      "Choose whether your next cert is a cloud fundamentals exam or a later Security+ plan.",
    ],
  },
  {
    slug: "building-your-first-study-routine",
    pathSlugs: [
      "help-desk",
      "networking",
      "cloud",
      "cybersecurity",
      "medical-billing-and-coding",
      "data-center-tech",
      "telecom-and-voip",
      "health-it",
      "data-entry",
    ],
    title: "Building your first study routine",
    summary:
      "Build a realistic weekly plan around work and family: short sessions, one certification target, practice questions, and a way to notice progress without burning out.",
    track: "Foundations",
    readingMinutes: 8,
    sections: [
      {
        heading: "A routine beats a heroic weekend",
        paragraphs: [
          "Most career changers study around a job, caregiving, or both. A plan that needs four free hours every night will fail in week two. A plan that uses 45 focused minutes on most days will still finish a fundamentals course.",
          "Pick a weekly hour budget you can keep during a normal week, not your best week. Five hours is enough to make progress. Ten hours is a strong pace if your schedule allows it. Write the hours on a calendar like appointments.",
        ],
      },
      {
        heading: "One target, three kinds of study",
        paragraphs: [
          "Choose one certification or one lesson track for the next month. Split study time across learning, practice, and review. Watching videos without questions feels productive and fades quickly. Questions without notes leave gaps. Notes without a schedule never get opened.",
        ],
        bullets: [
          "Learn: a lesson, official objectives, or a free video course.",
          "Practice: quiz questions, a home lab, or explaining the topic out loud.",
          "Review: rewrite weak spots in plain English and retry missed questions.",
        ],
      },
      {
        heading: "A sample week",
        paragraphs: [
          "Here is a starter week for someone with a full-time job. Adjust the days. Keep the mix.",
        ],
        bullets: [
          "Monday: 45 minutes of new material.",
          "Tuesday: 30 minutes of practice questions.",
          "Wednesday: 45 minutes of new material.",
          "Thursday: 30 minutes reviewing missed questions.",
          "Saturday: 60–90 minutes of a lab, flashcards, or a longer practice set.",
        ],
      },
      {
        heading: "How to know the routine is working",
        paragraphs: [
          "Track two things: hours studied, and one skill you can now explain. “I studied” is vague. “I can describe DNS, write a ticket, or compare A+ and Google IT Support” is progress. If you miss a day, start the next session. Do not try to repay the missed hours all at once.",
          "When a lesson or practice set feels easy twice in a row, move to the next objective. When it feels impossible, shrink the session and reread the basics. Consistency is the skill that gets people through the first certification.",
        ],
      },
    ],
    takeaways: [
      "A small weekly hour budget you can keep beats an ambitious plan you drop.",
      "Study one target at a time.",
      "Mix learning, practice, and review every week.",
      "Measure progress by what you can explain, not only by hours logged.",
    ],
    checklist: [
      "Choose a weekly hour budget for the next four weeks.",
      "Put study blocks on your calendar.",
      "Pick one certification or lesson track as the current target.",
      "After this week, write one skill you can explain that you could not explain before.",
    ],
  },
  {
    slug: "medical-billing-and-coding-starter",
    pathSlugs: ["medical-billing-and-coding"],
    title: "Medical billing and coding starter",
    summary:
      "See how a clinic visit becomes codes and a claim, and why accuracy and privacy matter more than memorizing every code on day one.",
    track: "Hidden Gems",
    readingMinutes: 8,
    sections: [
      {
        heading: "A claim is a translation job",
        paragraphs: [
          "A provider documents what happened. A coder turns that note into diagnosis and procedure codes. A biller sends the claim, watches the payer response, and works denials. You do not need to know every code before you start learning the flow.",
        ],
      },
      {
        heading: "The three code sets you will hear first",
        paragraphs: [
          "Beginners usually meet these three names. Learn what each one is for before you drill flashcards.",
        ],
        bullets: [
          "ICD-10-CM: why the patient was seen, the diagnosis.",
          "CPT: what was done, the procedure or service.",
          "HCPCS: supplies, drugs, and services that CPT does not cover.",
        ],
      },
      {
        heading: "Privacy is part of the job",
        paragraphs: [
          "Billing work uses protected health information. Do not paste real charts into study chats, and do not take screenshots of live systems. Practice on sample records only.",
        ],
      },
    ],
    takeaways: [
      "Coding and billing are different seats on the same revenue-cycle path.",
      "Learn the claim flow before you chase every code.",
      "HIPAA habits are job skills, not extra credit.",
    ],
    checklist: [
      "Draw the path from visit to payment in five boxes.",
      "Write one sentence each for ICD-10, CPT, and HCPCS.",
      "List two privacy rules you would follow with sample records.",
    ],
  },
  {
    slug: "data-center-tech-starter",
    pathSlugs: ["data-center-tech"],
    title: "Data center tech starter",
    summary:
      "Learn what a data center technician actually does on a shift: tickets, racks, cables, hardware swaps, and following a careful procedure.",
    track: "Hidden Gems",
    readingMinutes: 7,
    sections: [
      {
        heading: "The building is the computer",
        paragraphs: [
          "A data center is a secured building full of racks, power, and cooling. Technicians install gear, replace failed parts, run cables, and close tickets. The work is physical and procedural.",
        ],
      },
      {
        heading: "Tickets and remote hands",
        paragraphs: [
          "A customer or another team opens a ticket. You follow the steps, confirm the rack and device, make the change, and write down what you did. Remote hands means you are the person on site for someone who is not.",
        ],
      },
      {
        heading: "Safety is not optional",
        paragraphs: [
          "ESD straps, lifting help, and never guessing on power are part of looking hireable. Trades, warehouse, and military process work transfer well if you can describe them.",
        ],
      },
    ],
    takeaways: [
      "Data center work is hands-on IT operations, not only cloud dashboards.",
      "Clear tickets and careful procedure are the daily craft.",
      "Shift work is common, so ask about hours early.",
    ],
    checklist: [
      "Name three tasks a data center tech might do in one shift.",
      "Explain remote hands in one sentence.",
      "List two safety habits you would mention in an interview.",
    ],
  },
  {
    slug: "telecom-and-voip-starter",
    pathSlugs: ["telecom-and-voip"],
    title: "Telecom and VoIP starter",
    summary:
      "Follow a business phone call from handset to provider, and practice the first checks when someone says the phones are down.",
    track: "Hidden Gems",
    readingMinutes: 7,
    sections: [
      {
        heading: "Voice rides on the network",
        paragraphs: [
          "Modern office phones are usually VoIP: the call travels as data. If the network is unhealthy, the phones sound unhealthy. You still start with the user: which phone, what they heard, and whether one person or the whole office is affected.",
        ],
      },
      {
        heading: "Common first tickets",
        paragraphs: [
          "These show up constantly. You do not need to be a phone-system engineer to start sorting them.",
        ],
        bullets: [
          "The handset has no power or will not register.",
          "The caller hears you, but you cannot hear them.",
          "Softphone app works on Wi-Fi but not on a headset.",
          "The whole site lost inbound calls after a circuit change.",
        ],
      },
    ],
    takeaways: [
      "VoIP support is networking plus customer troubleshooting.",
      "Ask whether the problem is one phone or the whole site.",
      "Field and retail troubleshooting experience transfers well.",
    ],
    checklist: [
      "Sketch handset, local network, and provider as three hops.",
      "Write the first three questions you would ask on a phones-down ticket.",
      "Decide whether Network+ belongs on your near-term list.",
    ],
  },
  {
    slug: "health-it-starter",
    pathSlugs: ["health-it"],
    title: "Health IT starter",
    summary:
      "See how clinic tech support differs from a generic help desk: EHRs, shared devices, downtime, and privacy.",
    track: "Hidden Gems",
    readingMinutes: 8,
    sections: [
      {
        heading: "The chart is the workplace",
        paragraphs: [
          "Health IT support keeps electronic health records, printers, scanners, badges, and clinic Wi-Fi working. When those fail, patient care slows down. Calm communication matters as much as the fix.",
        ],
      },
      {
        heading: "Downtime is a real scenario",
        paragraphs: [
          "Clinics plan for EHR downtime. Support staff help people switch to the backup process and then recover cleanly. If you have worked a clinic front desk or floor, you already know why this matters.",
        ],
      },
      {
        heading: "Privacy shows up in ordinary tickets",
        paragraphs: [
          "A screenshot of a chart, a shared login, or a conversation in a hallway can become a privacy incident. Health IT staff are expected to notice that, not only reset the password.",
        ],
      },
    ],
    takeaways: [
      "Health IT is support work with clinical urgency and privacy rules.",
      "Healthcare experience is a hiring advantage when you translate it.",
      "EHR vendor training often happens after you are hired.",
    ],
    checklist: [
      "Name four tools a clinic support tech might touch in a day.",
      "Write one downtime question you would ask a nurse or front-desk lead.",
      "List two privacy mistakes to avoid on a live ticket.",
    ],
  },
  {
    slug: "data-entry-starter",
    pathSlugs: ["data-entry"],
    title: "Data entry starter",
    summary:
      "Build the habits entry-level records jobs actually test: accuracy, speed, consistent formats, and not leaking personal data.",
    track: "Hidden Gems",
    readingMinutes: 6,
    sections: [
      {
        heading: "Accuracy first",
        paragraphs: [
          "Employers can train a format. They cannot easily train someone who rushes and leaves silent errors. Practice copying records slowly enough that you catch swapped digits and missing fields.",
        ],
      },
      {
        heading: "Spreadsheets are the usual desk",
        paragraphs: [
          "Many data entry jobs live in Excel, Google Sheets, or a web form. Keep columns consistent, do not invent values, and flag anything that does not match the source.",
        ],
      },
      {
        heading: "Use it as a bridge if you want",
        paragraphs: [
          "Data entry can be the job that pays you while you study help desk, billing, or health IT. Keep one next path in view so the role stays a step, not a stall.",
        ],
      },
    ],
    takeaways: [
      "Accuracy beats raw speed at the start.",
      "Spreadsheet hygiene is a hireable skill.",
      "Data entry can fund the next, longer IT path.",
    ],
    checklist: [
      "Take a free typing test and write down speed and accuracy.",
      "Clean a 20-row sample sheet and note every check you made.",
      "Pick one next path if data entry is a bridge for you.",
    ],
  },
];

export function getLessonBySlug(slug: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function getLessonNeighbors(slug: string): {
  previous: Lesson | null;
  next: Lesson | null;
} {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: index > 0 ? lessons[index - 1] : null,
    next: index < lessons.length - 1 ? lessons[index + 1] : null,
  };
}
