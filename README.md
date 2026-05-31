# Daivik Kannan — Personal Site

A premium, dark, slightly-futuristic personal website built with **Next.js + TypeScript + Tailwind CSS + Framer Motion**, with a subtle terminal/operator accent, glassmorphism cards, full accessibility, a print-to-PDF resume mode, and SEO/Open-Graph tags.

It **statically exports** to plain HTML, so it deploys free on Vercel, Netlify, GitHub Pages or any static host.

---

## Run it locally

```bash
npm install      # first time only
npm run dev      # http://localhost:3000
```

To produce the static site:

```bash
npm run build    # outputs a static `out/` folder
```

> Requires Node 18.18+ (or 20+).

---

## ✏️ Where to edit your content

**99% of your edits happen in one file:**

### `src/content/site.ts`
Every piece of text, every link, every project, date, skill and achievement lives here. Change a string and it updates across the whole site. Anything written like `[THIS]` is a **placeholder** — replace it with your real detail. (I only used facts you gave me; I didn't invent dates, metrics, universities or URLs.)

Things to fill in / replace:
- **Links** — `socials` at the top (email, GitHub). Your LinkedIn is already wired to `linkedin.com/in/abhikannan`.
- **Dates** — anything in `[brackets]` in `experiences`, `achievements`, `education`.
- **Projects** — the last project card is a `placeholder: true` template — **duplicate that object** to add more.
- **Education** — currently placeholders; add your real degree/school.
- **Writing** — placeholder posts; add a `href` to link any of them out (e.g. to LinkedIn).
- **SEO** — the `seo` object (set your real domain once you have one).

### Other useful spots
- **Colours / theme** — `app/globals.css`, the `:root` block at the top. Change the `--accent-rgb` / `--accent2-rgb` values to re-tone the entire site.
- **Nav links** — `navLinks` in `src/content/site.ts`.
- **Social preview image** — add a 1200×630 PNG at `public/og.png`.
- **Favicon** — drop an `icon.png` (or `favicon.ico`) into the `app/` folder.

---

## Project structure

```
daivik-kannan-site/
├─ app/
│  ├─ layout.tsx          # fonts, SEO/OG metadata, <html>, animated background mount
│  ├─ page.tsx            # composes all sections in order
│  └─ globals.css         # design tokens, glassmorphism utilities, PRINT stylesheet
├─ src/
│  ├─ content/
│  │  └─ site.ts          # ⭐ ALL your content lives here
│  ├─ lib/
│  │  └─ hooks.ts         # typewriter, reduced-motion, scroll-spy
│  └─ components/
│     ├─ Navbar.tsx       # sticky nav, scroll-spy, mobile menu, "Download CV"
│     ├─ Hero.tsx         # name, typed line + blinking cursor, CTAs, socials
│     ├─ Footer.tsx
│     ├─ ui/
│     │  ├─ SectionHeading.tsx   # the "visitor@daivik:~$ cat about.md" headings
│     │  ├─ Reveal.tsx           # scroll-reveal wrapper (reduced-motion aware)
│     │  └─ AnimatedBackground.tsx
│     ├─ sections/        # About, Experience, Projects, Skills, Achievements,
│     │                   #   Writing, Education, ContactSection
│     └─ cards/           # ExperienceCard, ProjectCard, SkillBadge, AchievementCard
├─ next.config.mjs        # static export config
├─ tailwind.config.ts
└─ package.json
```

---

## Print / "Save as PDF" resume

Click **Download CV** in the navbar (or press `Cmd/Ctrl + P`). The print stylesheet strips the dark terminal theme, collapses the projects grid to a list, and gives you a clean black-on-white, recruiter-friendly resume.

---

## Deploy free

### GitHub Pages (one shot)
```bash
npm run build && npx gh-pages -d out
```
> For a **project** page (`username.github.io/REPO`), first uncomment `basePath`/`assetPrefix` in `next.config.mjs` and set them to `/REPO`. For a **user** page (`username.github.io`) leave them as-is.

### Netlify
Build command `npm run build`, publish directory `out`. (Or drag-and-drop the `out/` folder into Netlify.)

### Vercel
Import the repo — it auto-detects Next.js. Done.
