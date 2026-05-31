/* ============================================================================
 *  ✏️  EDIT YOUR WHOLE SITE FROM THIS ONE FILE
 * ----------------------------------------------------------------------------
 *  Every piece of text, every link, every project and every date lives here.
 *  Change a string below and it updates everywhere on the site.
 *
 *  Verified from your LinkedIn (linkedin.com/in/abhikannan). Email + GitHub are
 *  now your real ones. I did not invent anything.
 * ==========================================================================*/

/* ----------------------------- Types (don't need editing) ---------------- */
export type Social = {
  label: string;
  href: string;
  icon: "mail" | "github" | "linkedin" | "instagram";
};

export type Experience = {
  company: string;
  role: string;
  dates: string;
  location?: string;
  summary?: string;
  points: string[];
  tags?: string[];
};

// Compact one-line role — used by the "Startup ecosystem" and "Volunteering" lists.
export type CompactRole = {
  org: string;
  role: string;
  dates: string;
  blurb: string;
};

export type Project = {
  title: string;
  blurb: string;
  description: string;
  stack: string[];
  status?: string; // small badge, e.g. "Concept", "Award-winning"
  links?: { label: string; href: string }[];
  placeholder?: boolean; // renders the "duplicate me" template card
};

export type SkillGroup = {
  category: string;
  skills: string[];
};

export type Achievement = {
  title: string;
  detail: string;
  year?: string;
};

export type WritingPost = {
  title: string;
  excerpt: string;
  tag?: string;
  href?: string;
  status?: string;
};

export type EducationItem = {
  institution: string;
  qualification: string;
  dates: string;
  detail?: string;
};

/* ----------------------------- Profile + nav ----------------------------- */
export const profile = {
  name: "Daivik Kannan",
  // Short handle used in the navbar logo + terminal prompts (you go by "Dai")
  handle: "dai",
  role: "Project Management Degree Apprentice @ Amazon · Founder of DMT",
  // The terminal eyebrow above the hero name
  shellUser: "dai@portfolio",
  // The line that types out in the hero (kept short on purpose, fast to read)
  typedTagline:
    "building at the intersection of operations · AI · data · entrepreneurship",
  // Punchy paragraph under the hero headline
  intro:
    "I'm a 20-year-old founder and operator. I work inside Amazon's EU fleet-electrification programme, build data tools at Really Good Culture, and run my own ventures on the side. I turn messy operational problems into systems, dashboards and products that actually ship.",
};

export const socials: Social[] = [
  { label: "ta.abhik@gmail.com", href: "mailto:ta.abhik@gmail.com", icon: "mail" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abhikannan/", icon: "linkedin" },
  { label: "@dai.entre", href: "https://www.instagram.com/dai.entre/", icon: "instagram" },
  { label: "GitHub", href: "https://github.com/AI-7x", icon: "github" },
];

// Sticky-navbar links. `id` must match a section id in the page.
export const navLinks: { label: string; id: string }[] = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Achievements", id: "achievements" },
  { label: "Writing", id: "writing" },
  { label: "Contact", id: "contact" },
];

/* ----------------------------- About ------------------------------------- */
export const about = {
  // Each string is a paragraph.
  paragraphs: [
    "I'm a 20-year-old founder and operator building at the intersection of technology, data and business.",
    "I started two ventures before most people finish their first year of university. I co-founded DMT (Digital Maintenance Tag), a multi-award-winning AI safety tool for construction sites, and launched Potentia Pathfinder, an initiative that helps young people turn ideas into action.",
    "Rather than the traditional route, I took a gap year, went all-in on entrepreneurship — through The Graduate Guide, Kickstart Global and Stanford ASES London — and earned a place on Amazon's Project Management Degree Apprenticeship. I now work on electrifying Amazon's EU delivery fleet while studying for a BSc at the University of Exeter.",
    "Alongside that I build data and brand-intelligence tools at Really Good Culture. I care about where technology, data and business strategy meet — and about shipping things that work, not slides that look good.",
  ],
  // The "currently focused on" chips
  focus: [
    "AI workflow automation",
    "Fleet electrification & operations",
    "Data-driven project management",
    "Startup building",
  ],
};

/* ----------------------------- Experience -------------------------------- *
 * Verified from LinkedIn. Ordered by relevance (current flagship roles first).
 * One [bracketed] item below still needs a real detail from you.
 * -------------------------------------------------------------------------*/
export const experiences: Experience[] = [
  {
    company: "Amazon",
    role: "Project Management Degree Apprentice — Operations",
    dates: "Sep 2025 — Present",
    location: "London · EU Global Fleets & Products Electrification",
    summary:
      "Project management and data analysis on the programme electrifying Amazon's EU delivery fleet.",
    points: [
      "Work across the intersection of data and project management, supporting projects that advance the electrification of Amazon's delivery fleet — electric vans, trucks and charging infrastructure.",
      "Coordinate workstreams across operations, engineering and external partners across the UK and Europe (Paris, Munich and beyond), tracking milestones, risks and dependencies.",
      "Turn fleet and operational data into analysis and dashboards that inform rollout decisions.",
      "Study towards a BSc in Project Management at the University of Exeter alongside full-time work.",
    ],
    tags: ["Project management", "Data analysis", "Fleet electrification", "Operations"],
  },
  {
    company: "DMT — Digital Maintenance Tag",
    role: "Founder & CEO",
    dates: "Jan 2023 — Present",
    location: "United Kingdom",
    summary:
      "AI-powered construction-safety product replacing physical equipment tags with photo/video recognition.",
    points: [
      "Founded DMT to digitise work-at-height equipment checks using photo and video recognition, replacing paper tag systems like Scafftag.",
      "Began as a multi-award-winning project under the EDT Industrial Cadets Gold Award programme — winning Project of the Year and People's Choice at the EDT showcase.",
      "Developed with support from interior fit-out leaders Morgan Lovell and Overbury, and built a network across major construction firms.",
      "Alpha-tested on live sites with the operatives who would use it — 100% of those spoken to backed the idea, in an estimated £11T global market.",
    ],
    tags: ["Computer vision", "Product", "Safety-tech", "Pitching"],
  },
  {
    company: "Really Good Culture (RGC)",
    role: "Product Engineer & Data Analyst",
    dates: "Feb 2026 — Present",
    location: "London",
    summary: "Building predictive brand- and retail-intelligence tools.",
    points: [
      "Build the brand-intelligence engine — a multi-source pipeline that pulls live ad-library creative, customer sentiment, retail and Shopify product feeds, and visual-identity signals into one structured read on a brand and its competitors.",
      "Develop retail-intelligence data pipelines that analyse products across major UK retailers, using embeddings and theme clustering to surface forward-looking, category-level insight.",
      "Run cross-platform paid-ads analysis (Google, Meta, LinkedIn, TikTok) to benchmark creative and spend, turning raw exports into clear recommendations.",
      "Work across product engineering and data analysis — taking ideas from experiment to shippable feature.",
    ],
    tags: ["Data pipelines", "LLMs & embeddings", "Brand intelligence", "Retail intelligence"],
  },
  {
    company: "Potentia Pathfinder",
    role: "Co-Founder",
    dates: "Apr 2025 — Present",
    location: "Potentia Fellowship",
    summary:
      "Helping young people turn ideas into action through skills, mentorship and community.",
    points: [
      "Co-founded Potentia Pathfinder to support and empower young people through skills development, opportunities and community-driven growth.",
      "Selected as a Fellow in the Potentia Fellowship (Feb–Nov 2025), joining a cohort of high-potential founders and changemakers.",
      "[Add a specific: cohort size, schools reached, or an outcome you're proud of.]",
    ],
    tags: ["Programme design", "Entrepreneurship", "Mentoring"],
  },
  {
    company: "Parthenon Venture Limited",
    role: "Chief Operating Officer",
    dates: "May 2023 — Present",
    location: "London",
    summary: "The holding company behind my early ventures — RiseUP Trading and PropertybyUP.",
    points: [
      "Operate as COO across the group, putting structure and process around the ventures as they grow.",
      "Oversee RiseUP Trading and PropertybyUP under one roof.",
    ],
    tags: ["Operations", "Strategy", "Holding company"],
  },
  {
    company: "RiseUP Trading",
    role: "COO & CTO",
    dates: "Feb 2021 — Present",
    location: "London",
    summary: "Building a community and platform for young finance enthusiasts and entrepreneurs.",
    points: [
      "Help build a platform uniting young finance enthusiasts and entrepreneurs.",
      "Host networking events across London's financial districts, growing a community of future leaders.",
    ],
    tags: ["Community", "Operations", "Fintech"],
  },
  {
    company: "SSSCT Digital Development",
    role: "Co-Founder & COO",
    dates: "Jan 2025 — Present",
    location: "United Kingdom",
    summary: "Modernising the Sri Sathya Sai Charitable Trust's digital presence.",
    points: [
      "Co-founded SSSCT Digital Development to modernise the charitable trust's digital presence.",
      "Led the build of a new website and an online shop with secure payments and donation processing.",
    ],
    tags: ["Web", "E-commerce", "Social impact"],
  },
];

/* ----------------------------- Startup ecosystem ------------------------- *
 * Shorter gap-year roles, shown as a compact block under the main timeline.
 * Add/remove freely — they render as small cards.
 * -------------------------------------------------------------------------*/
export const ecosystem: CompactRole[] = [
  {
    org: "Kickstart Global",
    role: "Strategy Consultant",
    dates: "Feb — Oct 2025",
    blurb:
      "Supported the UK's first cross-university startup incubator across marketing, outreach, partnerships and tech.",
  },
  {
    org: "Stanford ASES",
    role: "Team Executive",
    dates: "Jan — Sep 2025",
    blurb: "Helped run the first London cohort of Stanford's premier entrepreneurship society.",
  },
  {
    org: "The Graduate Guide",
    role: "Marketing Intern",
    dates: "Feb — May 2025",
    blurb:
      "Built and ran the Webflow site, community marketing and content — and pitched at the Google event.",
  },
  {
    org: "Reewild",
    role: "Ambassador",
    dates: "Feb — Jul 2025",
    blurb:
      "Ambassador for the Mastercard-backed Planet Points programme for sustainable consumer habits.",
  },
  {
    org: "Headstart Global",
    role: "Partnerships Consultant",
    dates: "Mar — May 2025",
    blurb: "Built industry partnerships for a student micro-internship platform.",
  },
];

/* ----------------------------- Projects ---------------------------------- *
 * The last entry is a PLACEHOLDER template — duplicate it to add your own.
 * ✏️ Add real demo/repo links in the `links` array when you have them.
 * -------------------------------------------------------------------------*/
export const projects: Project[] = [
  {
    title: "DMT — Digital Maintenance Tag",
    blurb: "AI-powered construction-safety platform.",
    description:
      "Photo and video recognition that digitises work-at-height equipment checks and retires paper tag systems like Scafftag. A multi-award-winning concept built through the EDT Industrial Cadets programme and alpha-tested on live sites.",
    stack: ["Computer vision", "AI", "Safety-tech", "Product"],
    status: "Award-winning",
    links: [
      // { label: "Case study", href: "#" },
    ],
  },
  {
    title: "Brand Intelligence Engine",
    blurb: "Multi-source brand analysis in one picture.",
    description:
      "Pulls live ad-library creative, sentiment, Shopify feeds and visual-identity extraction into a single, structured read on any brand and its competitors. Built at Really Good Culture.",
    stack: ["Python", "LLMs", "Web scraping", "Data pipeline"],
    status: "In progress",
    links: [],
  },
  {
    title: "QuickSight → Asana Automation",
    blurb: "Keeps project and task data in lockstep.",
    description:
      "Workflow automation that syncs reporting data from Amazon QuickSight into Asana, so dashboards and task boards never drift out of alignment.",
    stack: ["Automation", "APIs", "QuickSight", "Asana"],
    links: [],
  },
  {
    title: "Teams Transcription Analysis",
    blurb: "Meetings, summarised and searchable.",
    description:
      "A dashboard concept that takes Microsoft Teams calls and produces transcription, speaker labelling and automatic summaries — turning meetings into searchable, actionable notes.",
    stack: ["Speech-to-text", "NLP", "Dashboard"],
    status: "Concept",
    links: [],
  },
  {
    title: "Potentia Pathfinder",
    blurb: "An entrepreneurship sprint for young people.",
    description:
      "A programme that takes students from a blank page to a pitched idea — built around real founder thinking rather than theory.",
    stack: ["Education", "Programme design", "Entrepreneurship"],
    links: [],
  },
  {
    // ── PLACEHOLDER — duplicate this whole object to add a new project ──
    title: "[Your next project]",
    blurb: "[One-line description of what it does.]",
    description:
      "[Two sentences on the problem, what you built, and the outcome. Keep it concrete.]",
    stack: ["[Tech]", "[Tech]", "[Tech]"],
    links: [
      { label: "Live demo", href: "#" },
      { label: "Repo", href: "#" },
    ],
    placeholder: true,
  },
];

/* ----------------------------- Skills ------------------------------------ */
export const skillGroups: SkillGroup[] = [
  {
    category: "Project Management & Operations",
    skills: [
      "Project planning",
      "Stakeholder management",
      "Risk & dependency tracking",
      "Process improvement",
      "Logistics",
      "Operational transformation",
    ],
  },
  {
    category: "Data & Automation",
    skills: [
      "Data analysis",
      "Amazon QuickSight",
      "Dashboards",
      "Workflow automation",
      "APIs",
      "[SQL / Python]",
    ],
  },
  {
    category: "AI Tools & Prototyping",
    skills: [
      "LLMs & prompting",
      "AI workflow design",
      "Computer vision (concept)",
      "Rapid prototyping",
      "Brand & retail intelligence",
    ],
  },
  {
    category: "Startup & Strategy",
    skills: [
      "Problem validation",
      "Pitching",
      "Go-to-market thinking",
      "Product strategy",
      "Business modelling",
    ],
  },
  {
    category: "Communication & Leadership",
    skills: [
      "Team leadership",
      "Public speaking",
      "Mentoring",
      "Business networking",
      "Stakeholder comms",
    ],
  },
];

/* ----------------------------- Achievements ------------------------------ *
 * Items without a year are ones I couldn't date from LinkedIn — add if you like.
 * -------------------------------------------------------------------------*/
export const achievements: Achievement[] = [
  {
    title: "Amazon Degree Apprenticeship",
    detail: "Selected onto Amazon's Project Management Degree Apprenticeship in Operations.",
    year: "2025",
  },
  {
    title: "EDT Industrial Cadets — Gold",
    detail: "Gold Award winner — the project became DMT, taking Project of the Year and People's Choice.",
    year: "2023",
  },
  {
    title: "Graduate Guide × Google",
    detail: "Pitched at The Graduate Guide × Google event during my gap year.",
    year: "2024",
  },
  {
    title: "VEX Robotics",
    detail: "Double award winners and World Championship quarter-finalists; national runners-up as team lead.",
  },
  {
    title: "Young Enterprise",
    detail: "Creativity & Innovation Award as COO of a 30-person student enterprise.",
  },
  {
    title: "AI Forge",
    detail: "Offered a place in the AI Forge startup incubator — after further research, I chose not to take it forward.",
  },
];

/* ----------------------------- Writing / thinking ------------------------ *
 * Placeholder posts. Add `href` to link out (e.g. to your LinkedIn or blog).
 * You already post on these exact themes — drop the post URLs in when ready.
 * -------------------------------------------------------------------------*/
export const writing: WritingPost[] = [
  {
    title: "Why operations is where AI becomes real",
    excerpt:
      "The flashy demos get attention, but the value shows up in the unglamorous places — rotas, routing, checks. A note on where AI actually earns its keep.",
    tag: "Operations × AI",
    status: "Coming soon",
  },
  {
    title: "What startups taught me about corporate execution",
    excerpt:
      "Founding DMT changed how I operate inside a company the size of Amazon. The overlap is bigger than people think — and so is the gap.",
    tag: "Founder notes",
    status: "Coming soon",
  },
  {
    title: "Building useful AI tools, not just impressive demos",
    excerpt:
      "A demo proves it's possible. A tool proves it's worth using. The distance between the two is where most projects quietly die.",
    tag: "Building",
    status: "Coming soon",
  },
];

/* ----------------------------- Volunteering ------------------------------ *
 * A small section for mentoring + community work.
 * -------------------------------------------------------------------------*/
export const volunteering: CompactRole[] = [
  {
    org: "Young Asians in Finance",
    role: "Mentor",
    dates: "2025 — Present",
    blurb: "Mentoring young people breaking into finance.",
  },
  {
    org: "Investate",
    role: "Mentor",
    dates: "2025 — Present",
    blurb: "Mentoring aspiring investors and entrepreneurs.",
  },
  {
    org: "Christ Church CE Primary School",
    role: "Student Teacher",
    dates: "2022 — 2023",
    blurb:
      "Taught primary pupils the basics of CAD, coding and electronics (TinkerCAD, Onshape, Scratch, BBC micro:bit).",
  },
];

/* ----------------------------- Programmes & early experience ------------- *
 * STEM / engineering programmes from before the apprenticeship.
 * -------------------------------------------------------------------------*/
export const programmes: CompactRole[] = [
  {
    org: "British Army",
    role: "REME Summer Programme",
    dates: "Jul 2022",
    blurb:
      "One of 13 students to complete the UK's first Royal Electrical & Mechanical Engineers course (103 Bn REME).",
  },
  {
    org: "InvestIN",
    role: "Young Engineer",
    dates: "Jul — Aug 2022",
    blurb:
      "On-site engineering work experience with industry experts — covering concepts like the Venturi and Coandă effects.",
  },
  {
    org: "University College London",
    role: "Mechanical Engineering Insight",
    dates: "Jun 2023",
    blurb:
      "A week at UCL through the EDT Industrial Cadets Silver Award — first-year lectures on the future of fuels and fluid dynamics.",
  },
  {
    org: "National Cyber Security Centre",
    role: "CyberFirst Advanced",
    dates: "Aug 2023",
    blurb:
      "Hands-on introduction to cybersecurity — key encryption and decryption, and the roles across the industry.",
  },
];

/* ----------------------------- Education --------------------------------- *
 * Verified from LinkedIn.
 * -------------------------------------------------------------------------*/
export const education: EducationItem[] = [
  {
    institution: "University of Exeter",
    qualification: "BSc Project Management",
    dates: "Sep 2025 — Jun 2028",
    detail: "Studied alongside my full-time Degree Apprenticeship at Amazon.",
  },
  {
    institution: "Queen Elizabeth's School, Barnet",
    qualification: "Secondary & Sixth Form",
    dates: "Sep 2017 — Jul 2024",
    detail:
      "Aspiring mechanical engineer turned founder. EDT Industrial Cadets Gold Award; early ventures and VEX Robotics.",
  },
];

/* ----------------------------- Contact ----------------------------------- */
export const contact = {
  headline: "Let's build something useful.",
  blurb:
    "Whether it's an operations problem, an AI project, or an idea worth pressure-testing — I'm always up for a conversation. Quickest to reach me by email or LinkedIn.",
  // The big email shown in the contact section (reuses socials above too).
  email: "ta.abhik@gmail.com",
};

/* ----------------------------- SEO / metadata ---------------------------- *
 * Used by app/layout.tsx. ✏️ Set your real domain once you have one.
 * -------------------------------------------------------------------------*/
export const seo = {
  siteUrl: "https://yourdomain.com",
  title: "Daivik Kannan — Founder, Operator & Data/AI-Driven PM",
  description:
    "Daivik (Dai) Kannan is a Project Management Degree Apprentice at Amazon and founder of DMT, working at the intersection of operations, AI, data and entrepreneurship.",
  ogImage: "/og.png", // add a 1200×630 image at public/og.png
};
