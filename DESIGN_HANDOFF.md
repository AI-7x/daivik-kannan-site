# Design Handoff — Daivik Kannan personal site

**For:** a Claude session picking this up to **improve the visual design**.
**Repo:** `/Users/kiviad/RGC/daivik-kannan-site`
**Read this top-to-bottom first, then run the site, then change things.** It's self-contained — you don't need the conversation that produced it.

---

## 0. Prime directive

Improve the **visual design** — hierarchy, polish, originality, motion, layout — **without breaking** any of the hard constraints in §6. This is a real person's portfolio aimed at recruiters and startup people; content accuracy and the things in §6 are non-negotiable. The look is yours to push.

If you're tempted to restructure content or rewrite copy: don't, unless it clearly serves the design and stays factually true (see §5 for what's verified vs placeholder).

---

## 1. What this is

A single-page personal site for **Daivik ("Dai") Kannan** — a 20-year-old Amazon Project Management Degree Apprentice, founder of DMT, and data/AI operator. Audience: **recruiters + founders/operators**. Desired feeling: *"young operator building serious things"* — premium, modern, slightly futuristic, credible. Not a generic CV template.

Two aesthetics are deliberately fused:
- **Premium dark + glassmorphism** (the dominant look).
- **A restrained terminal/operator accent** — section headers styled as shell prompts (`dai@portfolio:~$ cat about.md`), a blinking cursor + fast typewriter on the hero. *Decoration over a clean document, never a fake shell.*

The accent system was chosen to be **"futuristic for startup founders, stands out but not punchy/in-your-face"** (the owner's words): a refined **aqua-mint → periwinkle**, used sparingly.

---

## 2. Tech + how to run it

- **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + lucide-react.**
- Statically exported (`output: 'export'` in `next.config.mjs`) → `npm run build` produces `out/`.

```bash
npm install
npm run dev        # http://localhost:3000 (a launch.json config 'daivik-site' uses 3100)
npm run build      # static export to out/ — MUST stay green
npx tsc --noEmit   # type-check
```

**Verify visually** with the preview tooling (preview_start → screenshot/snapshot). Note: a running `next dev` and `next build` **fight over `.next/`** — stop the dev server (or `rm -rf .next`) before building, or you'll get spurious `/_document` / `/404` errors.

---

## 3. Design system — the contract you build against

Everything is centralised. **Re-tone the whole site by editing the `:root` block in `app/globals.css`.**

### Tokens (`app/globals.css` `:root`, space-separated RGB so Tailwind can do `/<alpha>`)
| Token | Value | Tailwind class | Use |
|---|---|---|---|
| `--bg-rgb` | `7 8 13` | `bg-bg` | page background (near-black, cool) |
| `--bg-soft-rgb` | `12 14 22` | `bg-bg-soft` | lifted panels |
| `--surface-rgb` | `16 19 28` | `bg-surface` | solid card base |
| `--text-rgb` | `233 235 241` | `text-text` | primary text |
| `--muted-rgb` | `165 173 187` | `text-muted` | secondary text (AA-passing) |
| `--faint-rgb` | `122 130 146` | `text-faint` | captions/labels |
| `--line-rgb` | `255 255 255` | `border-line` | hairlines/glass borders (used at low alpha) |
| `--accent-rgb` | `94 231 206` (#5EE7CE) | `text-accent` / `bg-accent` | primary accent, terminal cursor |
| `--accent2-rgb` | `124 140 255` (#7C8CFF) | `accent2` | gradient partner |

### Type (next/font, vars set in `app/layout.tsx`)
- `font-display` → **Space Grotesk** (headings)
- `font-sans` → **Inter** (body, default)
- `font-mono` → **JetBrains Mono** (shell prompts, dates, labels)

### Reusable classes (defined in `globals.css` `@layer components`)
- `.glass` — the glassmorphism surface (bg `rgba(255,255,255,0.045)`, 1px `rgba(255,255,255,0.09)` border, `backdrop-blur(16px) saturate(150%)`).
- `.glass-card` — `.glass` + rounded-2xl + **hover state** (accent border, lift `-3px`, accent glow) + a faint top highlight. **The workhorse — almost every card uses it.**
- `.shell-prompt` — the mono `user:~$ command` line (accent sigils).
- `.cursor` — the blinking block cursor.
- `.pill` — small glass chip (tags/eyebrows).
- `.btn-primary` (accent→accent2 gradient, dark text) / `.btn-ghost` (glass).
- `.accent-gradient-text` — text painted with the accent→accent2 gradient (used on hero name + a couple of emphasis lines).
- `.container-page` — shared gutter (`max-w-content` = 72rem, responsive px).

### Motion
- `Reveal` (`src/components/ui/Reveal.tsx`) — the **only** entrance animation primitive. Framer-motion fade-and-rise on in-view; renders static under reduced-motion. Sections use this, not raw `motion`.
- `AnimatedBackground` — fixed aurora blobs + faint perspective grid + vignette (decorative, `aria-hidden`, drift disabled under reduced-motion).
- Hero typewriter + cursor (`src/lib/hooks.ts → useTypewriter`), fast and skippable, disabled under reduced-motion.

---

## 4. Architecture / file map

```
app/
  layout.tsx        # fonts, SEO/OG metadata, <AnimatedBackground/>, skip-link, <html lang="en-GB">
  page.tsx          # section order (edit to reorder the page)
  globals.css       # ⭐ tokens, base, .glass utilities, reduced-motion, PRINT stylesheet
src/
  content/site.ts   # ⭐ ALL copy/links/data. Components import from here — never hardcode text.
  lib/hooks.ts      # usePrefersReducedMotion, useTypewriter, useActiveSection
  components/
    Navbar.tsx      # 'use client' — sticky, scroll-spy active link, mobile menu, "Download CV" (window.print)
    Hero.tsx        # 'use client' — typed tagline + cursor, CTAs, socials
    Footer.tsx      # shell "exit" line, back-to-top, socials
    ui/
      SectionHeading.tsx   # shell-prompt + <h2> + kicker (every section's heading)
      Reveal.tsx           # 'use client' — scroll-reveal wrapper
      AnimatedBackground.tsx # 'use client'
    sections/       # About, Experience, Projects, Skills, Achievements, Writing,
                    #   Education, Programmes, Volunteering, ContactSection  (all SERVER components)
    cards/          # ExperienceCard, ProjectCard, SkillBadge, AchievementCard
```

**Page order** (in `app/page.tsx`): Navbar → Hero → About → Experience (incl. a compact "Startup ecosystem" block) → Projects → Skills → Achievements → Writing → Education → Programmes → Volunteering → ContactSection → Footer.

`navLinks` in `site.ts` drives the navbar (currently 7: About, Experience, Projects, Skills, Achievements, Writing, Contact). Education / Programmes / Volunteering exist as sections **without** nav links.

---

## 5. Content state (what's real vs placeholder)

Content is **verified from the owner's LinkedIn** — keep it accurate. All of it lives in `src/content/site.ts`.

**Real / do not change for fun:** name, roles + dates (Amazon Sep 2025; DMT Jan 2023; RGC Feb 2026; etc.), education (Exeter, QE Barnet), achievements, programmes, volunteering, email `ta.abhik@gmail.com`, GitHub `AI-7x`, LinkedIn `in/abhikannan`, Instagram `@dai.entre`.

**Known placeholders (safe to leave; owner will fill):** one Potentia Pathfinder bullet, `seo.siteUrl` (`yourdomain.com`), the last Projects card (a deliberate "duplicate-me" template with `placeholder: true`), Writing posts (all "Coming soon"), and **`public/og.png` doesn't exist yet** (referenced in metadata).

---

## 6. HARD CONSTRAINTS — do not break these

1. **Content comes from `site.ts`.** Render it; don't hardcode copy into components.
2. **Section/card components are React Server Components** (no `'use client'`). Use `<Reveal>` for entrance motion and CSS/Tailwind for hover. Only `Navbar`, `Hero`, `Reveal`, `AnimatedBackground` are client components. If you add interactivity, isolate it in a small client component — don't make whole sections client.
3. **Accessibility (WCAG AA).** Keep contrast (the tokens pass — if you change `--accent-rgb`/text colours, re-check ≥4.5:1 for text). Keep semantic HTML, the skip-link, `aria-hidden` on decorative icons/elements, visible focus (`:focus-visible` ring), and keyboard nav.
4. **`prefers-reduced-motion`** must fully disable typewriter + background drift + reveals (handled centrally — keep new motion behind `usePrefersReducedMotion` or `Reveal`).
5. **Print stylesheet** (`@media print` in `globals.css`) must still output a clean **black-on-white resume**: theme stripped, projects grid collapses to a list (`.print-list`), chrome hidden (`.no-print`). If you add chrome (nav-like UI), mark it `.no-print`. Test with Cmd/Ctrl+P.
6. **Static export** — no server components doing runtime fetches, no API routes, no dynamic params; `next/image` stays `unoptimized`. `npm run build` must stay green.
7. **`site.ts` is the single content source** and the `:root` tokens are the single theme source — keep that model intact (it's how the owner edits the site).

---

## 7. Design intent (why it looks like it does)

- **Terminal accents = operator credibility.** Shell-prompt headings, mono dates, blinking cursor. Kept tasteful so the document stays readable/selectable/printable.
- **Glassmorphism = modern/premium** without heavy chrome.
- **Restrained aqua-mint→periwinkle** = distinctive but not neon (explicit owner ask: "stands out but not too punchy / in your face").
- **One typewriter line only** (the hero positioning line), fast + skippable — never make the reader wait.

---

## 8. Honest critique + opportunities (this is the "improve" brief)

The current design is clean, consistent and accessible — but it's **safe**. Where it could level up (ordered by impact; all optional, none mandatory):

1. **Sameness of cards.** Nearly every section is "grid of `.glass-card` with an accent-tinted icon square." Achievements, Volunteering, Programmes and the ecosystem block look almost identical. **Biggest opportunity:** introduce visual variety — a **bento/asymmetric layout**, differing card sizes, or distinct treatments per section so the eye isn't fed the same module 6 times.
2. **Hero is type-only.** Strong but could be more arresting — a portrait/asset, an animated terminal window, a stat strip (e.g. "2 ventures · £11T market · World Champs QF"), or a more art-directed background. Currently the aurora is *very* subtle.
3. **Featured Projects are all equal.** Consider featuring **DMT** larger (it's the flagship) — a hero project card + smaller supporting ones (bento), rather than a uniform 3-col grid.
4. **Rhythm is uniform.** Every section is `py-20 sm:py-28` + `SectionHeading` + grid. Vary vertical rhythm, add section dividers/transitions, maybe alternating alignment, to create pacing.
5. **Type scale is restrained.** Space Grotesk can go bigger/bolder for editorial impact (hero, section titles). Consider a tighter, more expressive display scale.
6. **Single accent pair, used uniformly.** Could introduce subtle per-section tonal shifts or a secondary supporting hue, or more deliberate gradient art — without losing the "not punchy" brief.
7. **Motion is entrance-only.** Tasteful **scroll-linked** effects, hover micro-interactions, or a more alive hero would add premium feel (keep all of it behind reduced-motion).
8. **Density of the bottom stack.** Education → Programmes → Volunteering are three similar compact sections in a row. Consider merging/relating them visually or giving them one shared "more about me" treatment.
9. **Empty states.** Writing ("Coming soon") and the placeholder project card are functional but plain — could be designed intentionally.
10. **Missing `og.png`** (1200×630) and no favicon — worth designing as part of the brand.
11. **Dark-only.** A light theme isn't required, but if pursued, the token system makes it feasible (add a `prefers-color-scheme` / class-based palette).

**What NOT to lose while improving:** the operator/terminal personality, readability, the editability model (`site.ts` + tokens), and everything in §6.

---

## 9. Suggested workflow for the improving session

1. Read this doc + skim `globals.css`, `tailwind.config.ts`, `site.ts`, `Hero.tsx` (the canonical style reference).
2. `npm install && npm run dev`; open the preview.
3. Make changes — prefer editing **tokens in `globals.css`** and **component markup/Tailwind**; keep new shared styles as `@layer components` utilities so they stay reusable.
4. If adding sections/cards, follow the existing pattern: server component, `SectionHeading`, `.glass-card`, `<Reveal>`, content from `site.ts`.
5. **Verify before claiming done** (§10).

## 10. Verification checklist (run every round)
- [ ] `npm run build` green (stop dev server / `rm -rf .next` first).
- [ ] `npx tsc --noEmit` clean.
- [ ] Browser console: no errors (esp. React key warnings).
- [ ] Mobile **375px**: layout holds, nav menu works.
- [ ] **Print preview** (Cmd/Ctrl+P): clean B&W resume, no dark theme, projects as a list.
- [ ] **Reduced motion** (OS setting): no typewriter/drift/reveal motion, everything readable.
- [ ] Contrast still ≥ AA if any colours changed.
