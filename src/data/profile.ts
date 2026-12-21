export interface SkillSpecRow {
  index: string;
  domain: string;
  technologies: string[];
  stage: "Core" | "Learning" | "Active";
}

export interface EngineeringLogEntry {
  id: string;
  title: string;
  detail: string;
  status: "Active" | "In Progress" | "Next" | "Queued";
}

export const PROFILE = {
  name: "Lakshya Netam",
  headline: "Computer Science Undergraduate",
  statusPill: "B.Tech CSE '28 · BIT Mesra",
  bio: "Second-year Computer Science student building backend systems in Java, practicing Data Structures & Algorithms, and automating workflows with self-hosted n8n.",
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "lakshyanetam83@gmail.com",
  socials: {
    github: "https://github.com/COSMO-4545",
    leetcode: "https://leetcode.com",
    linkedin:
      "https://www.linkedin.com/in/lakshya-netam-602008457?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    gfg: "https://www.geeksforgeeks.org",
  },
} as const;

export const SKILL_SPEC_ROWS: SkillSpecRow[] = [
  {
    index: "01",
    domain: "Languages",
    technologies: ["Java", "Python", "C", "SQL"],
    stage: "Core",
  },
  {
    index: "02",
    domain: "Backend & DevOps",
    technologies: ["Spring Boot", "REST APIs", "Docker", "Git & GitHub"],
    stage: "Learning",
  },
  {
    index: "03",
    domain: "Data & AI Automation",
    technologies: [
      "Pandas",
      "NumPy",
      "Self-Hosted n8n",
      "AI Workflow Integration",
    ],
    stage: "Active",
  },
];

export const DSA_TOPICS = [
  "Arrays",
  "Binary Search",
  "Recursion",
  "OOP",
] as const;

export const ENGINEERING_LOG: EngineeringLogEntry[] = [
  {
    id: "core-java",
    title: "Core Java",
    detail: "Collections (HashMap, PriorityQueue), OOP, exceptions, file I/O.",
    status: "Active",
  },
  {
    id: "spring-boot",
    title: "Spring Boot",
    detail: "IoC, layered architecture, controllers, and JPA foundations.",
    status: "In Progress",
  },
  {
    id: "rest-apis",
    title: "REST APIs",
    detail: "Endpoint design, validation, HTTP status semantics, JSON contracts.",
    status: "Next",
  },
  {
    id: "docker-cloud",
    title: "Docker & Cloud Deployment",
    detail: "Containerizing Java services for reproducible local & cloud runs.",
    status: "Queued",
  },
];
