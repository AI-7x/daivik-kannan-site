/* ============================================================================
 *  ✏️  EDIT YOUR WHOLE SITE FROM THIS ONE FILE
 * ----------------------------------------------------------------------------
 *  Every piece of text, every link, every project and every date lives here.
 *  Change a string below and it updates everywhere on the site.
 *
 *  Re-tone the whole look from `app/globals.css` (the `:root` block) — colours
 *  and fonts are tokens, this file is words.
 * ==========================================================================*/

/* ----------------------------- Types ------------------------------------- */
export type Social = {
  label: string;
  href: string;
  icon: "mail" | "github" | "linkedin" | "instagram";
};

// A single role on the Experience list.
export type WorkRole = {
  role: string;
  org: string;
  dates: string;
  blurb: string;
};

export type Project = {
  title: string;
  sub: string;
  description: string;
  tags: string[];
  meta: string; // small label, e.g. "RGC · 2026"
  status?: string; // pill, e.g. "Shipped", "Flagship"
  featured?: boolean; // renders the large flagship card (spans 2 cols)
  facts?: [string, string][]; // [value, label] — only shown on the featured card
};

export type SkillGroup = {
  category: string;
  skills: string[];
};

export type Achievement = {
  title: string;
  year?: string; // blank renders an em-dash
};

export type Stat = {
  value: string;
  label: string;
};

/* ----------------------------- Profile + hero ---------------------------- */
export const profile = {
  name: "Daivik Kannan",
  // Mono kicker above the headline
  kicker: "AI Product Engineer · Founder · Data & PM",
  // Pill above the kicker
  openLine: "Open to engineering roles & collaborations",
  // The headline reads "Building things that actually <word>." where <word>
  // rotates through `headlineWords` (first item is the static fallback).
  headlineWords: ["ship.", "scale.", "last.", "matter."],
  intro:
    "I'm Daivik — an AI Product Engineer and founder who turns ideas into shipped, revenue-generating products. I build full-stack B2B platforms, AI agents and internal tooling end to end at Really Good Culture, and drive fleet-electrification analytics at Amazon.",
};

// The hero credibility strip (4 verified numbers).
export const stats: Stat[] = [
  { value: "£1M", label: "target MRR · Watch Humans platform" },
  { value: "~180", label: "automated tests · Call Analyzer" },
  { value: "Gold", label: "EDT Industrial Cadets Award" },
  { value: "Top 8", label: "VEX Robotics Worlds · 2021" },
];

export const socials: Social[] = [
  { label: "ta.abhik@gmail.com", href: "mailto:ta.abhik@gmail.com", icon: "mail" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abhikannan/", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/AI-7x", icon: "github" },
  { label: "Instagram", href: "https://www.instagram.com/dai.entre/", icon: "instagram" },
];

// Sticky-navbar links. `id` must match a section id in the page.
export const navLinks: { label: string; id: string }[] = [
  { label: "About", id: "about" },
  { label: "Experience", id: "work" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
];

/* ----------------------------- About ------------------------------------- */
export const about = {
  note: "Who I am in 30 seconds.",
  // Big lead statement
  lead: "I turn ideas into shipped, revenue-generating products — owning everything from data modelling and strategy through to writing, testing and deploying production code.",
  paragraphs: [
    "I build full-stack B2B platforms, AI agents and internal tooling end to end, using modern AI-augmented engineering workflows to deliver high-quality work at pace. My experience spans the full delivery lifecycle — from data analysis and stakeholder management at Amazon to founding and scaling my own ventures.",
    "I'm equally comfortable interrogating a dataset, defining a roadmap, and writing the code that ships. I translate complex technical problems into clear commercial outcomes for technical and non-technical audiences alike, thrive in fast-moving, ambiguous environments, and pick up new tools, stacks and domains fast.",
  ],
  // Rendered as a row of "— item" labels
  focus: [
    "Full-stack engineering",
    "AI agents & LLMs",
    "Data & delivery",
    "Startup building",
  ],
};

/* ----------------------------- Experience -------------------------------- *
 * Engineering, founding and operating — in parallel. Current flagship first.
 * -------------------------------------------------------------------------*/
export const experiences: WorkRole[] = [
  {
    role: "Project Manager",
    org: "Amazon",
    dates: "Sep 2025 — Now",
    blurb:
      "Driving the electrification of Amazon's European delivery fleet and proprietary EV charging infrastructure, at the intersection of data analytics and programme management. I analyse operational and programme data to track performance and mitigate risk — producing the evidence base behind senior-leadership OPEX and CAPEX budgeting — and partner with global, cross-functional teams.",
  },
  {
    role: "AI Product Engineer",
    org: "Really Good Culture",
    dates: "Feb 2026 — Now",
    blurb:
      "Engineering full-stack B2B products in TypeScript and Next.js for Watch Humans, a shopper-psychographic data platform on a roadmap targeting £1M monthly recurring revenue. I design and build AI agents and MCP interoperability tooling, and own features end to end — from data modelling through to testing with Playwright and deploying production code.",
  },
  {
    role: "Founder & CEO",
    org: "DMT",
    dates: "Jan 2023 — Now",
    blurb:
      "Founded a technology venture improving construction-site safety and efficiency through AI-powered photo and video recognition — taking an EDT Industrial Cadets Gold Award concept through to a viable, marketable product, now building and raising investment.",
  },
  {
    role: "Co-Founder",
    org: "Potentia Pathfinder",
    dates: "Apr 2025 — Now",
    blurb:
      "Co-founded an initiative equipping school students with practical entrepreneurship skills, mentorship and real-world startup exposure — addressing the gap left by traditional curricula.",
  },
  {
    role: "Strategy Consultant",
    org: "Kickstart Global",
    dates: "Feb — Oct 2025",
    blurb:
      "Supported high-potential ventures at the UK's first cross-university startup incubator (backed by KPMG, Google and Microsoft Ventures) across strategy, marketing, tech and partnerships — within a network that has launched 75+ startups and secured over £6M for founders under 24.",
  },
  {
    role: "Brand Ambassador · Marketing Intern",
    org: "Reewild · The Graduate Guide",
    dates: "Feb — Jul 2025",
    blurb:
      "Promoted sustainable consumer habits for Reewild's Mastercard-backed Planet Points Programme, and built and maintained The Graduate Guide's Webflow site (performance, security, SEO) alongside social, newsletter and community campaigns.",
  },
];

/* ----------------------------- Projects ---------------------------------- *
 * The first entry (featured: true) renders as the large flagship card.
 * -------------------------------------------------------------------------*/
export const projects: Project[] = [
  {
    title: "Bloom AI — reverse-engineered",
    sub: "Cloning a YC brand-OS inside our pipeline",
    description:
      "Reverse-engineered Bloom AI (YC P26, trybloom.ai) — “the brand layer for agents” that turns a company's brand into callable infrastructure via API and MCP. I rebuilt its core Brand-OS behaviour inside our own stack: unifying a brand's scattered signals (site, social, ad creative, visual identity) into one structured, queryable brand system that downstream agents can call to generate on-brand copy, creative and competitive research — matching the capability a 2025-founded, YC-backed San Francisco team is building.",
    tags: ["MCP", "LLM agents", "Brand OS", "TypeScript", "Python"],
    meta: "RGC · 2026",
    status: "Flagship",
    featured: true,
    facts: [
      ["YC P26", "batch"],
      ["2025", "founded"],
      ["San Francisco", "HQ"],
      ["API · MCP", "how it ships"],
    ],
  },
  {
    title: "Conduit",
    sub: "AI agent for ISA transfer processing",
    description:
      "An AI agent that automates ISA transfer-authority processing end to end: Claude vision for form extraction, a pure-TypeScript CASS/ISA rules engine, and live FCA counterparty checks. Demoed at the Cursor × Briefcase London hackathon.",
    tags: ["Next.js 15", "TypeScript", "shadcn/ui", "Claude API"],
    meta: "Hackathon · 2026",
    status: "Hackathon build",
  },
  {
    title: "Call Analyzer",
    sub: "Client-call intelligence service",
    description:
      "A Python service that turns client calls — Fireflies transcripts or raw audio — into structured analysis reports, pairing deterministic audio metrics with a single LLM synthesis pass. Deployed headless on Fly.io with an authenticated dashboard and weekly rollups; hardened with ~180 automated tests.",
    tags: ["Python", "Anthropic API", "Fly.io"],
    meta: "RGC · 2026",
    status: "Shipped",
  },
  {
    title: "Brand-Intelligence Pipeline",
    sub: "Multi-source brand profiling engine",
    description:
      "Profiles any brand from public signals — live ad libraries, customer sentiment, retail and Shopify presence, and visual identity — into a structured intelligence record, with retail pipelines using embeddings and theme clustering across large datasets.",
    tags: ["Next.js", "Prisma", "Python", "Embeddings"],
    meta: "RGC · 2026",
    status: "In production",
  },
  {
    title: "Paid-Ads Audit System",
    sub: "Multi-platform ad-account analysis",
    description:
      "Scores live ad accounts across Google, Meta, LinkedIn, TikTok and Microsoft against a large best-practice library, surfacing wasted spend and optimisation opportunities — architected around parallel, specialised AI agents that roll up into a single health score and action plan.",
    tags: ["TypeScript", "Parallel AI agents", "Ad APIs"],
    meta: "RGC · 2026",
    status: "Shipped",
  },
  {
    title: "DMT",
    sub: "Construction-site safety vision platform",
    description:
      "AI photo and video recognition that flags site-safety and maintenance issues, taken from an award-winning concept to a working, demoable product behind the venture.",
    tags: ["Computer vision", "Web app"],
    meta: "2023 — Now",
    status: "Award-winning",
  },
  {
    title: "Personal Portfolio",
    sub: "Statically-exported Next.js site",
    description:
      "My own portfolio as a statically-exported Next.js app with a print-to-PDF resume mode, full accessibility and SEO, and a custom design system.",
    tags: ["Next.js 14", "TypeScript", "Framer Motion"],
    meta: "2025",
    status: "Live",
  },
];

/* ----------------------------- Skills ------------------------------------ */
export const skillGroups: SkillGroup[] = [
  {
    category: "AI & Engineering",
    skills: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Node.js",
      "Python",
      "C / C++",
      "REST APIs",
      "Prisma",
      "SQL / Postgres",
      "Playwright",
      "Tailwind",
      "shadcn/ui",
      "Git",
      "AI agents",
      "LLMs — Claude · GPT · Gemini",
      "MCP tooling",
      "Claude Code",
    ],
  },
  {
    category: "Data & Delivery",
    skills: [
      "Data analysis",
      "Dashboards & reporting",
      "SQL & ETL pipelines",
      "Embeddings & clustering",
      "OPEX / CAPEX & KPI modelling",
      "Power BI",
      "Fly.io · Vercel",
      "Agile & roadmapping",
      "Risk & stakeholder mgmt",
      "Asana",
    ],
  },
  {
    category: "Design & Prototyping",
    skills: [
      "UX wireframing",
      "User-journey mapping",
      "Design systems",
      "Framer Motion",
      "CAD — SolidWorks · Fusion 360 · Onshape",
      "Catia · Inventor",
      "Rapid prototyping",
      "3D printing — Cura · PrusaSlicer",
    ],
  },
];

/* ----------------------------- Recognition ------------------------------- */
export const achievements: Achievement[] = [
  { title: "Team Innovation award & 8th — VEX Robotics World Championships", year: "2021" },
  { title: "London Design & Innovation award — Young Enterprise", year: "2021" },
  { title: "Gold Award — EDT Industrial Cadets" },
  { title: "Project of the Year, Innovation & People's Choice — EDT Showcase" },
];

/* ----------------------------- Contact ----------------------------------- */
export const contact = {
  // Headline reads "Let's turn a problem into <emphasis>"
  headlineLead: "Let's turn a problem into",
  headlineEmphasis: "something that ships.",
  blurb: "The fastest way to reach me is email — I read everything.",
  email: "ta.abhik@gmail.com",
};

/* ----------------------------- SEO / metadata ---------------------------- *
 * Used by app/layout.tsx. ✏️ Set your real domain once you have one, and add a
 * 1200×630 image at public/og.png.
 * -------------------------------------------------------------------------*/
export const seo = {
  siteUrl: "https://yourdomain.com",
  title: "Daivik Kannan — AI Product Engineer",
  description:
    "Daivik Kannan is an AI Product Engineer and founder who turns ideas into shipped, revenue-generating products — building full-stack B2B platforms, AI agents and internal tooling at Really Good Culture, and driving fleet-electrification analytics at Amazon.",
  ogImage: "/og.png",
};
