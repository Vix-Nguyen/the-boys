// Single source of truth for all CV content.
// Every style page imports this and renders it in its own bespoke way.
// Facts only — do not invent employers, dates, or credentials.

export const profile = {
  name: "Vi Nguyen",
  role: "Full-stack Software Engineer",
  location: "Ho Chi Minh City",
  tagline: "Full-stack · AI automation",
  lede:
    "I build web systems and AI workflow tools with React, TypeScript, Python, Django, FastAPI, and cloud deployment experience.",
  email: "nguyenvipy@gmail.com",
  github: "https://github.com/Vix-Nguyen",
  githubLabel: "github.com/Vix-Nguyen",
  linkedin: "https://linkedin.com/in/vi-nguyen-nguyen",
  linkedinLabel: "linkedin.com/in/vi-nguyen-nguyen",
};

export type Metric = { value: string; label: string };

export const metrics: Metric[] = [
  { value: "4", label: "years of experience" },
  { value: "14", label: "departments supported" },
  { value: "100", label: "internal users" },
  { value: "400", label: "daily transactions" },
  { value: "97%", label: "test coverage" },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  accent: "yellow" | "mint" | "coral";
  bullets: string[];
};

export const experiences: Experience[] = [
  {
    role: "Founding Software Engineer",
    company: "Glacis Inc",
    period: "12/2025 - 04/2026",
    accent: "yellow",
    bullets: [
      "Built an AI logistics platform with workflow automation, SOPs, and a real-time Control Tower.",
      "Created workflow versioning so teams could edit, roll back, and ship safely.",
      "Improved production security, including prompt-injection, XSS, CSP, and multi-tenant auth risks.",
      "Added WorkOS SSO for enterprise onboarding.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Bosch Global Software Technologies Vietnam",
    period: "02/2024 - 11/2025",
    accent: "mint",
    bullets: [
      "Built Django systems for manufacturing, accounting, and warehouse teams across 14 departments.",
      "Created React/TypeScript interfaces for internal LLM tools used by leadership and finance teams.",
      "Improved FastAPI services with Redis for more reliable backend performance.",
      "Shipped production apps with VMs, OpenShift, Azure DevOps, and deployment scripts.",
    ],
  },
  {
    role: "Back-end Developer",
    company: "Novobi JSC",
    period: "04/2022 - 09/2023",
    accent: "coral",
    bullets: [
      "Developed 12 Odoo modules for inventory, manufacturing, sales, purchase, and e-commerce.",
      "Connected Odoo with Shopify, Amazon, and eBay through custom APIs.",
      "Trained 6 client stakeholders and helped build a 97% coverage testing setup.",
    ],
  },
];

export type Strength = { title: string; body: string };

export const strengths: Strength[] = [
  {
    title: "AI workflow systems",
    body: "Workflow builders, LLM tools, prompt-injection mitigation, and automation logic.",
  },
  {
    title: "Internal tools",
    body: "Manufacturing, accounting, warehouse, and leadership-facing systems people actually used.",
  },
  {
    title: "Full-stack delivery",
    body: "React, TypeScript, Django, FastAPI, Tailwind, Alpine.js, REST APIs, and testing.",
  },
  {
    title: "Cloud deployments",
    body: "Docker, Kubernetes, AWS, Azure, OpenShift, Azure DevOps, VMs, and release scripts.",
  },
];

export type SkillGroup = { group: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  { group: "Backend", skills: ["Python", "Django", "FastAPI", "Odoo", "Go Fiber", "REST APIs"] },
  { group: "Frontend", skills: ["React", "TypeScript", "JavaScript", "Alpine.js", "Tailwind CSS", "React Flow"] },
  { group: "AI + Workflow", skills: ["Agentic workflows", "LLM tools", "Automation systems", "Prompt-injection mitigation"] },
  { group: "Cloud + DevOps", skills: ["Docker", "Kubernetes", "AWS", "Azure", "OpenShift", "Azure DevOps"] },
  { group: "Data", skills: ["PostgreSQL", "MySQL", "SQL Server", "Redis"] },
];

export const education = {
  school: "Ho Chi Minh City University of Technology (HCMUT)",
  shortSchool: "HCMUT",
  degree: "Computer Science graduate",
  logo: "/hcmut-logo.svg",
  highlights: [
    "Azure Data Engineer Associate",
    "TOEIC 870",
    "Zalo AI Challenge 2020 — honorable mention, Top 12",
  ],
};

// Style routes — used by the floating picker.
export type StyleKey = "neo-brutalism" | "minimalist" | "glassmorphism" | "vintage";

export const STYLES: { key: StyleKey; label: string; href: string; icon: string }[] = [
  { key: "neo-brutalism", label: "Neo-Brutalism", href: "/",        icon: "✦" },
  { key: "minimalist",    label: "Minimalist",    href: "/minimal", icon: "—" },
  { key: "glassmorphism", label: "Glassmorphism", href: "/glass",   icon: "◎" },
  { key: "vintage",       label: "Vintage",       href: "/vintage", icon: "❧" },
];
