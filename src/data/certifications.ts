import { Certification, CertificationTrack } from "@/lib/types";

export const CERTIFICATION_TRACKS: CertificationTrack[] = [
  "IT Support",
  "Networking",
  "Security",
  "Cloud",
];

export const certifications: Certification[] = [
  {
    id: "comptia-a-plus",
    name: "CompTIA A+",
    issuer: "CompTIA",
    track: "IT Support",
    bestFor:
      "Career changers who want a widely recognized first IT credential for help desk, desktop support, or field technician roles.",
    examCost:
      "About $274 USD per exam in the U.S. A+ requires two exams (Core 1 and Core 2), so budget about $548 before tax. Prices vary by country.",
    studyTime:
      "Often 2–4 months of part-time study if you are new to hardware, operating systems, and troubleshooting.",
    difficulty:
      "Beginner to moderate. Broader than a single cloud fundamentals exam because it covers devices, OS, networking basics, and support process.",
    startingOrder:
      "A strong first or second step. Take this after, or alongside, a structured intro like Google IT Support if you want a vendor-neutral exam employers already know.",
    summary:
      "A+ is the usual “I can support real users and machines” certification. You must pass both current exams from the same version. It pairs well with home labs: install an OS, replace RAM, and practice writing tickets.",
    resources: [
      {
        name: "CompTIA A+ certification page",
        url: "https://www.comptia.org/en-us/certifications/a/",
        note: "Official overview, exam versions, and links to Core 1 and Core 2.",
      },
      {
        name: "CompTIA A+ Core 1 (220-1201) details",
        url: "https://www.comptia.org/en-us/certifications/a/core-1-v15/",
        note: "Official exam details and an objectives summary for Core 1.",
      },
      {
        name: "Professor Messer A+ 220-1201 course",
        url: "https://www.professormesser.com/free-a-plus-training/220-1201/220-1201-video/220-1201-training-course/",
        note: "Free video course covering the Core 1 objectives.",
      },
      {
        name: "Professor Messer A+ 220-1202 course",
        url: "https://www.professormesser.com/free-a-plus-training/220-1202/220-1202-video/220-1202-training-course/",
        note: "Free video course covering the Core 2 objectives.",
      },
    ],
  },
  {
    id: "google-it-support",
    name: "Google IT Support",
    issuer: "Google",
    track: "IT Support",
    bestFor:
      "Complete beginners who want a guided, job-oriented course before or instead of jumping straight into a proctored exam.",
    examCost:
      "No single proctored exam fee. In the U.S. and Canada, Coursera lists about $49 USD per month after a free trial. Many learners finish in 3–6 months.",
    studyTime:
      "Google describes a 3–6 month path. Coursera also lists about 3 months at 10 hours a week.",
    difficulty:
      "Beginner. Built for people with no prior IT experience, with videos, quizzes, and hands-on activities.",
    startingOrder:
      "Often the gentlest first step. Use it to learn the vocabulary, then decide whether A+ is worth the exam cost for the jobs you want.",
    summary:
      "This is a professional certificate, not a CompTIA exam. It covers troubleshooting, networking, operating systems, system administration, and security at an introductory level, and it is a practical on-ramp if exam pressure is not the right first move.",
    resources: [
      {
        name: "Google IT Support Certificate",
        url: "https://grow.google/certificates/it-support/",
        note: "Official program page, including cost and time estimates.",
      },
      {
        name: "Google IT Support on Coursera",
        url: "https://www.coursera.org/professional-certificates/google-it-support",
        note: "Where the certificate courses are hosted.",
      },
    ],
  },
  {
    id: "comptia-network-plus",
    name: "CompTIA Network+",
    issuer: "CompTIA",
    track: "Networking",
    bestFor:
      "People aiming at support, NOC, or junior network roles who already know basic troubleshooting and want networking to feel less mysterious.",
    examCost:
      "About $399 USD for one exam attempt in the U.S. Confirm the current voucher price for your country before you buy.",
    studyTime:
      "Often 1–3 months after you already understand IP addresses, Wi-Fi, and basic troubleshooting. Longer if networking is brand new.",
    difficulty:
      "Moderate. More abstract than A+ for many beginners because it covers addressing, protocols, and troubleshooting across a whole network.",
    startingOrder:
      "Usually after A+ or equivalent support experience. CompTIA recommends A+ plus some hands-on time, but career changers can start Network+ after the nxthop networking lesson if they already grasp the basics.",
    summary:
      "Network+ validates that you can talk about connectivity, documentation, wireless, and common network failures. It is a common next credential after a first support certification.",
    resources: [
      {
        name: "CompTIA Network+ certification page",
        url: "https://www.comptia.org/en-us/certifications/network/",
        note: "Official exam details and objectives summary for N10-009.",
      },
      {
        name: "Professor Messer Network+ N10-009 course",
        url: "https://www.professormesser.com/network-plus/n10-009/n10-009-video/n10-009-training-course/",
        note: "Free video course for the current Network+ exam.",
      },
      {
        name: "Professor Messer home",
        url: "https://www.professormesser.com/",
        note: "Index of free A+, Network+, and Security+ training.",
      },
    ],
  },
  {
    id: "comptia-security-plus",
    name: "CompTIA Security+",
    issuer: "CompTIA",
    track: "Security",
    bestFor:
      "Career changers who already have IT foundations and want a widely requested security baseline for support, sysadmin, or junior analyst paths.",
    examCost:
      "About $439 USD for one exam attempt in the U.S. Confirm the current voucher price and exam version before you buy.",
    studyTime:
      "Often 2–3 months of focused study. Professor Messer notes that most students take about that long, depending on experience.",
    difficulty:
      "Moderate to challenging for true beginners. The current exam expects you to reason about threats, architecture, and operations, not only memorize terms.",
    startingOrder:
      "Usually after A+ and Network+, or after equivalent support and networking knowledge. Security+ is rarely the best first certification if you have never worked through a troubleshooting ticket.",
    summary:
      "Security+ is a common requirement in government and contractor job posts. Study the current exam version only. As of late 2026, Security+ V8 (SY0-801) is the new version, and V7 remains available until its retirement dates.",
    resources: [
      {
        name: "CompTIA Security+ certification page",
        url: "https://www.comptia.org/en-us/certifications/security/",
        note: "Official overview of current and retiring Security+ versions.",
      },
      {
        name: "CompTIA Security+ V8 details",
        url: "https://www.comptia.org/en-us/certifications/security/v8/",
        note: "Official SY0-801 exam details and objectives summary.",
      },
      {
        name: "Professor Messer Security+ SY0-801 course",
        url: "https://www.professormesser.com/sy0-801-certification-course/",
        note: "Free study hub for the current Security+ V8 exam.",
      },
    ],
  },
  {
    id: "aws-cloud-practitioner",
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    track: "Cloud",
    bestFor:
      "People who want cloud vocabulary for AWS-heavy employers, including career changers with little or no IT background.",
    examCost:
      "AWS lists the exam at $100 USD. Local taxes and currency conversion can change the amount you pay.",
    studyTime:
      "Often 2–6 weeks of part-time study. The official Cloud Practitioner Essentials course is about 13 hours, plus practice questions.",
    difficulty:
      "Beginner. Conceptual rather than hands-on administration. You explain services, pricing, and shared responsibility more than you configure servers.",
    startingOrder:
      "A reasonable early cloud step, even before A+, if job posts mention AWS. Pair it with support fundamentals if you want a help desk job that also touches cloud tools.",
    summary:
      "Cloud Practitioner is a foundational AWS certification. It is useful for literacy and for showing you can talk about cloud with a team. It is not a substitute for support or networking skills if those are what the job actually does all day.",
    resources: [
      {
        name: "AWS Certified Cloud Practitioner",
        url: "https://aws.amazon.com/certification/certified-cloud-practitioner/",
        note: "Official exam overview, cost, and prep plan.",
      },
      {
        name: "AWS Cloud Practitioner exam guide",
        url: "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html",
        note: "Official CLF-C02 content outline.",
      },
      {
        name: "AWS Skill Builder",
        url: "https://skillbuilder.aws/",
        note: "AWS’s learning site, including free foundational courses.",
      },
      {
        name: "AWS Cloud Practitioner Essentials",
        url: "https://skillbuilder.aws/learn/94T2BEN85A/aws-cloud-practitioner-essentials",
        note: "Free digital course aimed at people starting with AWS.",
      },
    ],
  },
  {
    id: "microsoft-az-900",
    name: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    track: "Cloud",
    bestFor:
      "Career changers targeting Microsoft 365, Azure, or Windows-heavy workplaces who need a first cloud credential.",
    examCost:
      "About $99 USD in the United States. Microsoft prices the exam by the country where you sit it, so check the official page for your location.",
    studyTime:
      "Often 1–4 weeks of part-time study if you already know basic IT terms. Longer if cloud concepts are new.",
    difficulty:
      "Beginner. Similar in spirit to AWS Cloud Practitioner: concepts, Azure services, and governance rather than deep administration.",
    startingOrder:
      "A reasonable early cloud step for Microsoft shops. You can take it before A+ if a posting asks for Azure literacy, then return to support or networking certs for hands-on roles.",
    summary:
      "AZ-900 covers cloud concepts, core Azure services, and Azure management and governance. Microsoft Learn has a free learning path series built for this exam, which makes it one of the more approachable paid exams on this list.",
    resources: [
      {
        name: "Microsoft Certified: Azure Fundamentals",
        url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/",
        note: "Official certification page, exam format, and scheduling links.",
      },
      {
        name: "AZ-900 study guide",
        url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900",
        note: "Official skills outline for the current exam.",
      },
      {
        name: "Describe cloud concepts learning path",
        url: "https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/",
        note: "Free Microsoft Learn path and the first part of the AZ-900 series.",
      },
    ],
  },
];
