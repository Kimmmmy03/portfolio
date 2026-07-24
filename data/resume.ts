// -----------------------------------------------------------------------------
// Single source of truth for all site content.
// Edit values here to update the site; no need to touch component code.
// -----------------------------------------------------------------------------

export const profile = {
  name: "Akmal Hakimi Bin Abd Rashid",
  shortName: "Akmal Hakimi",
  role: "Software Engineering Student",
  tagline: "Software Engineering Student & Aspiring AI/Full-Stack Engineer",
  // Rotated inline in the hero tagline: "Software Engineering student &
  // aspiring [ROLE] engineer."
  roles: ["Full-Stack", "AI", "Mobile", "Cloud"],
  location: "Cyberjaya, Selangor, Malaysia",
  email: "akmalhakimi1150@gmail.com",
  phone: "+60 18-359 2092",
  resumePath: "/resume.pdf",
  // Filename the browser saves the resume as (via the anchor `download` attr).
  resumeDownloadName: "RESUME - AKMAL HAKIMI BIN ABD RASHID.pdf",
  photoPath: "/profile.png",
  socials: {
    github: "https://github.com/Kimmmmy03",
    linkedin: "https://www.linkedin.com/in/akmal-hakimi-bin-abd-rashid/",
  },
} as const;

// Internship availability shown in the hero and contact sections.
export const availability = {
  earliest: "September 2026",
  officialStart: "12 October 2026",
  officialEnd: "12 February 2027",
  // Short line for the hero badge.
  short: "Available from September 2026",
  // Full sentence for the contact section.
  full: "I can start as early as September 2026. My official internship period runs 12 October 2026 to 12 February 2027.",
} as const;

// Short punchy stats for the hero strip.
// `to` drives the CountUp animation; `suffix`/`prefix` frame it. When `text`
// is set, the value is shown as-is (no counting).
export type Highlight = {
  to?: number;
  prefix?: string;
  suffix?: string;
  text?: string;
  label: string;
};

export const highlights: Highlight[] = [
  { text: "3.66", label: "Current CGPA" },
  { to: 5, suffix: "/5", label: "Dean's List Semesters" },
  { to: 2, suffix: "×", label: "International Gold Awards" },
  { text: "JPA", label: "Scholarship Recipient" },
];

export const about = [
  "I'm a JPA scholar and Software Engineering student at Universiti Kuala Lumpur MIIT, on the Dean's List for all five of my semesters so far. I build full-stack and mobile applications with Flutter, Next.js, and FastAPI, grounded in a solid foundation of SQL, NoSQL, REST API design, and data structures & algorithms.",
  "My focus lately is applied AI: Generative AI, Retrieval-Augmented Generation (RAG), LangChain, and multi-agent LLM pipelines, paired with cloud deployment on Google Cloud Platform and Agile/Scrum team workflows. I like taking an idea from a whiteboard sketch to a production-grade system that people can actually use.",
  "That work has been recognised with two international Gold Awards and multiple national and international hackathon placements, consistently shipped under competitive, deadline-driven conditions. I'm now looking for an internship where I can keep building meaningful software alongside a strong engineering team.",
] as const;

export type SkillGroup = {
  category: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "Java", "C#", "Dart", "PHP", "SQL", "HTML", "CSS"],
  },
  {
    category: "Frameworks & Libraries",
    skills: ["Next.js", "Flutter", "FastAPI", "LangChain", "REST APIs", "Microservices"],
  },
  {
    category: "AI / LLM Engineering",
    skills: [
      "Generative AI",
      "RAG",
      "Multi-Agent Systems",
      "Prompt Engineering",
      "LLM Orchestration",
      "Vector Databases (ChromaDB)",
    ],
  },
  {
    category: "Data & Cloud",
    skills: [
      "NoSQL (Firestore)",
      "Supabase",
      "Google Cloud Platform",
      "Cloud Run",
      "Azure AI Foundry",
    ],
  },
  {
    category: "Tools & Practices",
    skills: [
      "Git / GitHub",
      "CI/CD (GitHub Actions)",
      "Agile / Scrum",
      "Unit Testing",
      "Data Structures & Algorithms",
    ],
  },
];

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  badge?: string;
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: "MySmartStudy",
    subtitle: "AI-Enhanced Collaborative LMS · Final Year Project",
    description:
      "A full-stack learning management system covering course management, quizzes, a gradebook, and real-time collaborative mind-mapping. I engineered a production RAG pipeline (ChromaDB + Gemini 2.5 Flash) deployed on Google Cloud Run.",
    tags: ["Next.js", "Flutter", "FastAPI", "RAG", "ChromaDB", "GCP"],
    badge: "2× International Gold · MyIPO Registered",
  },
  {
    title: "Procurement AI System",
    subtitle: "Chin Hin Hackathon 2026 · DXP-E · Merit Award & Finalist",
    description:
      "A dual-portal system for demand forecasting, purchase approvals, and PO generation. I architected a 3-agent Azure AI Foundry pipeline that automatically flags and escalates purchase orders exceeding a 5% price variance, cutting manual procurement review.",
    tags: ["Azure AI Foundry", "Multi-Agent", "Forecasting", "Full-Stack"],
    badge: "Merit Award · Finalist",
  },
  {
    title: "Intelligent Credit Assessment Copilot",
    subtitle: "Chin Hin Hackathon",
    description:
      "A 4-agent Azure AI Foundry pipeline that turns raw credit reports into a 100-point B2B credit scorecard, with a human-in-the-loop scoring dashboard that cut B2B credit assessment time by over 99%, from hours to under 30 seconds.",
    tags: ["Azure AI Foundry", "Multi-Agent", "LLM", "Dashboard"],
  },
  {
    title: "GeminiCraft",
    subtitle: "AI-Powered IoT Development Workbench · Gemini 3 Hackathon",
    description:
      "A computer-vision feature powered by Gemini 3 that auto-assigns GPIO pins from hand-drawn sketches, plus a real-time safety validator and direct browser-to-ESP32 firmware flashing over the WebSerial API.",
    tags: ["Gemini 3", "Computer Vision", "IoT", "WebSerial", "ESP32"],
  },
];

export type EducationItem = {
  institution: string;
  degree: string;
  period: string;
  detail: string;
  coursework: string[];
};

export const education: EducationItem[] = [
  {
    institution: "Universiti Kuala Lumpur, MIIT",
    degree: "Bachelor of Information Technology (Hons.) in Software Engineering",
    period: "2023 to Expected Mar 2027",
    detail: "Current CGPA: 3.66 · Dean's List (5/5 semesters) · JPA Scholar (PIDN)",
    coursework: [
      "Web Development",
      "Mobile Development",
      "Internet of Things",
      "Information Security",
      "Computer Networks",
      "IT Project Management",
    ],
  },
];

export type Achievement = {
  title: string;
  level: string;
  year: string;
};

export const achievements: Achievement[] = [
  { title: "Gold Award · IVIX Innovation Competition", level: "International", year: "2026" },
  { title: "Gold Award · FIISME 2026", level: "International", year: "2026" },
  { title: "Chin Hin Hackathon 2026 · DXP-E (Merit Award, Finalist)", level: "National", year: "2026" },
  { title: "Gemini 3 Hackathon (Devpost)", level: "International", year: "2026" },
  { title: "Cursor x Anthropic Hackathon Malaysia", level: "International", year: "2025" },
  { title: "KitaHack 2026", level: "National", year: "2026" },
  { title: "Dean's List Award (5 of 5 Semesters)", level: "University", year: "2023 to 2025" },
  { title: "JPA · Program Ijazah Dalam Negara (PIDN)", level: "Scholarship", year: "2024" },
  { title: "Google AI Professional Certificate", level: "Certification", year: "2026" },
  { title: "Google Project Management Specialization", level: "Certification", year: "2025" },
];

export type Involvement = {
  role: string;
  organization: string;
  period: string;
  detail?: string;
};

export const involvement: Involvement[] = [
  {
    role: "Floor Manager",
    organization: "Appreciation Night & Dean's List Awards, UniKL MIIT",
    period: "2024 to 2025",
    detail: "Managed floor operations for major university-wide recognition events.",
  },
  {
    role: "Committee Member · Protocol Team",
    organization: "MIIT Phantom Unite & Welcoming Orientation Week (WOW), UniKL MIIT",
    period: "2024 to 2025",
  },
];

export const languages = [
  { name: "Bahasa Malaysia", level: "Native" },
  { name: "English", level: "Fluent · MUET Band 4" },
] as const;
