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

// Page sections, in order. Used by the nav menu and the footer.
export const navSections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
] as const;

// Current status shown in the hero and contact sections.
export const availability = {
  // Pill label in the hero.
  badge: "Open to opportunities",
  // Short line next to the hero badge.
  short: "Available from 15 Feb 2027",
  // Intro paragraph in the contact section.
  intro:
    "I'm currently interning at KWAP until 12 February 2027 and available for any opportunity from 15 February 2027. If you think I'd be a good fit for your team, I'd love to hear from you.",
  // Full sentence for the contact section.
  full: "Available for any opportunity from 15 February 2027.",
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
  { text: "3.70", label: "Current CGPA" },
  { to: 6, suffix: "/6", label: "Dean's List Semesters" },
  { to: 3, suffix: "×", label: "International Gold Awards" },
  { text: "JPA", label: "Scholarship Recipient" },
];

export const about = [
  "I'm a JPA scholar and Software Engineering student at Universiti Kuala Lumpur MIIT (CGPA 3.70), on the Dean's List for all six of my semesters so far. I'm currently interning at KWAP in the Technology Solution Delivery (TSV) team, building software and AI workflows with agentic coding tools, and I take on freelance client projects through Aura Labs.",
  "I build full-stack and mobile applications with Flutter, Next.js, and FastAPI, grounded in SQL, NoSQL, REST API design, and data structures & algorithms. My focus is applied AI: Generative AI, Retrieval-Augmented Generation (RAG), LangChain, and multi-agent LLM pipelines, paired with cloud deployment on Google Cloud Platform and Agile/Scrum team workflows.",
  "That work has been recognised with three international Gold Awards, an international Silver Award, and multiple national and international hackathon placements, consistently shipped under competitive, deadline-driven conditions.",
] as const;

export type ExperienceItem = {
  role: string;
  organization: string;
  link?: { label: string; href: string };
  period: string;
  points: string[];
  tags: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Intern · Technology Solution Delivery (TSV)",
    organization: "Kumpulan Wang Persaraan (Diperbadankan) · KWAP",
    period: "Ongoing to 12 Feb 2027",
    points: [
      "Developed full-stack features (C#/.NET, JavaScript, Microsoft SQL Server) for KWAP's internal work-management system, including dashboards, charts, filters, a customizable home page and secure access through Active Directory (LDAP), giving staff clearer visibility of their work.",
      "Built automated end-to-end tests with Playwright, supported the Eggplant QA automation pilot and created an AI tool that generates QA test documents, cutting manual testing and documentation effort.",
      "Set up multi-agent AI coding workflows (Claude Code, Codex, agy) and local models (Ollama), delivered a team knowledge-transfer session on AI-assisted coding and presented the system at a KWAP HQ demo, working in Agile/Scrum with PMO and QA teams using Fork/Git.",
    ],
    tags: [
      "C# / .NET",
      "JavaScript",
      "Microsoft SQL Server",
      "Active Directory (LDAP)",
      "Playwright",
      "Eggplant",
      "Agentic Coding",
      "Ollama",
    ],
  },
  {
    role: "Freelance Software Developer",
    organization: "Aura Labs",
    link: { label: "auralabs.my", href: "https://auralabs.my" },
    period: "Ongoing",
    points: [
      "Delivered end-to-end software projects for multiple clients, from requirements to deployment, helping them launch working digital solutions.",
    ],
    tags: ["Full-Stack", "Client Delivery"],
  },
];

export type SkillGroup = {
  category: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "Java", "C#", "JavaScript", "Dart", "PHP", "SQL", "HTML", "CSS"],
  },
  {
    category: "Frameworks & Libraries",
    skills: ["Next.js", "Flutter", "FastAPI", ".NET", "LangChain", "REST APIs", "Microservices"],
  },
  {
    category: "AI / LLM Engineering",
    skills: [
      "Generative AI",
      "RAG",
      "Multi-Agent Systems",
      "Prompt Engineering",
      "LLM Orchestration",
      "Agentic Coding (Claude Code, Codex, agy)",
      "Agent Skills",
      "Local LLMs (Ollama)",
      "AI Workflow Automation",
      "Vector Databases (ChromaDB)",
    ],
  },
  {
    category: "Data & Cloud",
    skills: [
      "Microsoft SQL Server",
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
      "GitLab",
      "Fork",
      "Active Directory (LDAP)",
      "CI/CD (GitHub Actions)",
      "Agile / Scrum",
      "Unit Testing",
      "E2E Testing (Playwright, Selenium, Eggplant)",
      "Project Risk Management",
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
    title: "NADI",
    subtitle: "Navigasi Aptitud Digital Interaktif · SK Kangka Tebrau, Johor · i-i ARC 2026",
    description:
      "A digital career-guidance tool for Year Six pupils, co-built for SK Kangka Tebrau where I served as Technical and Academic Advisor alongside a UniKL MIIT lecturer. Our action research validated NADI's effectiveness in raising career awareness, giving counselling teachers a digital guidance tool, and earned a Certificate of Appreciation at the National Counselling Teachers Professionalism Symposium 2026.",
    tags: ["EdTech", "Action Research", "Career Guidance"],
    badge: "International Gold (Action Research) · Silver (Innovation)",
  },
  {
    title: "MySmartStudy",
    subtitle: "AI-Enhanced Collaborative LMS · Final Year Project",
    description:
      "A full-stack learning management system I co-developed, covering course management, quizzes, a gradebook, and real-time collaborative mind-mapping. I engineered a production RAG pipeline (ChromaDB + Gemini 2.5 Flash) deployed on Google Cloud Run.",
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
    detail: "Current CGPA: 3.70 · Dean's List (6/6 semesters) · JPA Scholar (PIDN)",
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
  { title: "Gold Award · i-i ARC 2026 (NADI Action Research)", level: "International", year: "2026" },
  { title: "Silver Award · i-i ARC 2026 (NADI Innovation Project)", level: "International", year: "2026" },
  { title: "Gold Award · IVIX Innovation Competition", level: "International", year: "2026" },
  { title: "Gold Award · FIISME 2026", level: "International", year: "2026" },
  { title: "Certificate of Appreciation · Technical & Academic Advisor, NADI (SK Kangka Tebrau)", level: "Recognition", year: "2026" },
  { title: "Chin Hin Hackathon 2026 · DXP-E (Merit Award, Finalist)", level: "National", year: "2026" },
  { title: "Gemini 3 Hackathon (Devpost)", level: "International", year: "2026" },
  { title: "Cursor x Anthropic Hackathon Malaysia", level: "International", year: "2025" },
  { title: "KitaHack 2026", level: "National", year: "2026" },
  { title: "Dean's List Award (6 of 6 Semesters)", level: "University", year: "2023 to 2026" },
  { title: "JPA · Program Ijazah Dalam Negara (PIDN)", level: "Scholarship", year: "2023 to Present" },
  { title: "AI-Powered Project Management (PXP)", level: "Certification", year: "2026" },
  { title: "Project Risk Management (PXP)", level: "Certification", year: "2026" },
  { title: "Google AI Professional Certificate", level: "Certification", year: "2026" },
  { title: "Google Project Management Specialization", level: "Certification", year: "2025" },
  { title: "MUET Band 4", level: "Certification", year: "2023" },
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
    detail: "Managed floor operations for university-wide recognition events, keeping programmes on schedule and running smoothly.",
  },
  {
    role: "Committee Member · Protocol Team",
    organization: "MIIT Phantom Unite & Welcoming Orientation Week (WOW), UniKL MIIT",
    period: "2024 to 2025",
    detail: "Supported protocol and orientation operations, helping deliver well-organised welcome events.",
  },
];

export const languages = [
  { name: "Bahasa Malaysia", level: "Native" },
  { name: "English", level: "Fluent · MUET Band 4" },
] as const;
