import { InterviewPrompt } from "@/lib/types";

export const prompts: InterviewPrompt[] = [
  {
    id: "behavioral-1",
    category: "Behavioral",
    tool: "Either",
    title: "Full mock interview, entry-level IT",
    prompt:
      "Act as a hiring manager interviewing me for an entry-level IT support role. Ask me one question at a time, wait for my answer, then give brief feedback before asking the next question. Mix behavioral and basic technical questions. Start now.",
  },
  {
    id: "behavioral-2",
    category: "Behavioral",
    tool: "Either",
    title: "STAR method drill",
    prompt:
      "I'm going to give you a behavioral interview question for an IT role. Ask it, let me answer, then grade my answer against the STAR method (Situation, Task, Action, Result) and tell me exactly what to add or cut.",
  },
  {
    id: "behavioral-3",
    category: "Behavioral",
    tool: "Either",
    title: "Handling a frustrated user",
    prompt:
      "Roleplay as an angry, non-technical end user whose computer 'just stopped working' right before a deadline. I am the help desk technician. Stay in character, escalate realistically if I respond poorly, and de-escalate if I handle it well.",
  },
  {
    id: "technical-1",
    category: "Technical",
    tool: "Either",
    title: "CompTIA A+ rapid fire",
    prompt:
      "Quiz me with 10 rapid-fire CompTIA A+ level questions covering hardware, operating systems, and troubleshooting, one at a time. Tell me immediately if I'm right or wrong and give a one-sentence explanation.",
  },
  {
    id: "technical-2",
    category: "Technical",
    tool: "Either",
    title: "Explain it like I'm interviewing",
    prompt:
      "Ask me to explain the following concepts as if I were answering in a technical interview, one at a time, and critique my explanations for clarity and accuracy: IP address vs. MAC address, DNS, DHCP, subnetting, and the OSI model.",
  },
  {
    id: "networking-1",
    category: "Networking",
    tool: "Either",
    title: "CCNA-style scenario interview",
    prompt:
      "Act as a network engineering interviewer. Give me realistic CCNA-level scenario questions (e.g., a switch port won't come up, VLANs aren't talking, routing loop symptoms). Ask what I would check first, then respond as the environment would based on what I say.",
  },
  {
    id: "networking-2",
    category: "Networking",
    tool: "Either",
    title: "Whiteboard the OSI model",
    prompt:
      "Interview me on the OSI model like I'm at a whiteboard. Ask me to name each layer, give an example protocol at that layer, and describe a real failure that would show up there. Correct me when I mix up layers.",
  },
  {
    id: "helpdesk-1",
    category: "Help Desk / Support",
    tool: "Either",
    title: "Ticket triage practice",
    prompt:
      "Give me a short, vague help desk ticket description. I'll respond with the clarifying questions I'd ask the user. Tell me what I missed and what a strong technician would have asked. Then give me a new ticket.",
  },
  {
    id: "helpdesk-2",
    category: "Help Desk / Support",
    tool: "Either",
    title: "Talk me through a fix over the phone",
    prompt:
      "Roleplay as a non-technical remote employee with a specific computer problem (pick one: can't connect to Wi-Fi, printer not working, can't access shared drive, VPN won't connect). I have to walk you through fixing it using only plain language, no jargon. Push back if I use jargon.",
  },
  {
    id: "sysadmin-1",
    category: "System Admin",
    tool: "Either",
    title: "Junior sysadmin scenario interview",
    prompt:
      "Interview me for a junior system administrator role. Ask scenario-based questions about user account management, patching, backups, and basic Active Directory concepts. After each answer, tell me what a stronger answer would include.",
  },
  {
    id: "sysadmin-2",
    category: "System Admin",
    tool: "Either",
    title: "Explain a home lab project",
    prompt:
      "Act as an interviewer who is skeptical of self-taught candidates. Ask me to describe a home lab or personal project I've built, then dig into technical details and challenge me on decisions I made. Be tough but fair.",
  },
  {
    id: "behavioral-4",
    category: "Behavioral",
    tool: "Either",
    title: "Weakness / no-experience question",
    prompt:
      "Ask me 'why should we hire you with no professional IT experience?' and similar questions about weaknesses or gaps. Push back on vague answers and help me turn each answer into something concrete and specific to IT.",
  },
];
