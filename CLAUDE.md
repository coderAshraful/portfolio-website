# Portfolio Website — Claude Code Context

This is Ashraful Alam's personal portfolio website. It is a faithful visual and structural clone of smanahian.com, adapted with Ashraful's own content and identity.

---

## Tech Stack

| | |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 |
| Fonts | `system-ui, -apple-system, Segoe UI, sans-serif` (no external fonts) |
| Animation | Pure CSS keyframes + Tailwind `transition` — no animation libraries |
| Deployment | Vercel |

---

## Running Locally

```bash
npm install
npm run dev       # starts on :3000, auto-increments if busy
npm run build     # production build check
npm run lint      # ESLint
```

---

## Design Tokens

| Token | Value |
|---|---|
| Background | `#0a0f1a` |
| Surface / Card | `#0f1623` |
| Card border | `#1e2d40` |
| Text primary | `#f1f5f9` |
| Text muted | `#64748b` |
| Accent / Cyan | `#00b4d8` |
| Accent hover | `#0ea5e9` |
| Badge gold | `#f59e0b` |
| Badge silver | `#94a3b8` |
| Badge bronze | `#b45309` |
| Max content width | `900px` centered, `24px` horizontal padding |

These tokens are declared in `tailwind.config.ts` as custom color names (`bg`, `surface`, `border`, `primary`, `muted`, `accent`, `accent-hover`, `badge-gold`, `badge-silver`, `badge-bronze`) and in `app/globals.css` as CSS custom properties.

---

## File Structure

```
portfolio-website/
├── app/
│   ├── layout.tsx          # SEO metadata, Open Graph, Schema.org JSON-LD
│   ├── page.tsx            # Root page — assembles all sections, IntersectionObserver animations
│   └── globals.css         # Design tokens, scrollbar, section animation classes, tag-pill utility
├── components/
│   ├── Nav.tsx             # Sticky nav, dropdowns, active section tracking, mobile hamburger
│   ├── Footer.tsx          # 4-col footer: brand, nav, profiles, bottom bar + chips
│   ├── sections/
│   │   ├── Hero.tsx        # Headline, subline, CTA buttons, 3 floating CSS orbs
│   │   ├── About.tsx       # Profile photo, bio, badges, 7 social links
│   │   ├── Work.tsx        # 2 work entries, type badges, bullets, tag pills
│   │   ├── Projects.tsx    # 2 projects, left accent border, GitHub links
│   │   ├── Volunteering.tsx# Stats row + 6-entry timeline
│   │   ├── Education.tsx   # 4 education entries with activities
│   │   ├── Publications.tsx# "Coming Soon" state — no content yet
│   │   ├── Awards.tsx      # 12 awards in 3 categories, medal badges, 3-col grid
│   │   ├── UWC.tsx         # 5 blocks: overview, IB subjects, activities, stats, scholarship
│   │   └── More.tsx        # IELTS scores, language progress bars, certifications
│   └── ui/
│       ├── SectionHeader.tsx  # Cyan h2 + muted subtitle
│       ├── PillBadge.tsx      # Colored pill (default/hl/sl/gold/silver/bronze variants)
│       ├── StatCard.tsx       # Value + label stat card
│       ├── TimelineDot.tsx    # Animated dot for timeline items
│       └── SocialLink.tsx     # Icon + label + subtitle + ↗ social row
├── data/
│   └── content.ts          # SINGLE SOURCE OF TRUTH — all content lives here
├── public/
│   └── profile.jpg         # Converted from Alam_Ashraful.HEIC via sips
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

---

## Content Architecture — IMPORTANT

**All content lives exclusively in `data/content.ts`.** No text, URL, score, date, or label should appear in any component file. To update anything — bio paragraph, a new award, a new job — edit only `data/content.ts`. Components import and render these exports directly.

Exported objects:
- `hero` — headline, tagline, subline, CTA buttons
- `about` — name, bio (3 paragraphs), badges, 7 social links, photo path
- `work` — array of `WorkEntry` (2 entries)
- `projects` — array of `ProjectEntry` (2 entries)
- `volunteering` — array of `VolunteerEntry` (6 entries)
- `education` — array of `EducationEntry` (4 entries)
- `ibSubjects` — 6 IB subjects (reused by UWC section)
- `publications` — `{ papers, articles, comingSoon: true }`
- `awards` — stats row + 3 categories, 12 total award items
- `uwc` — school, overview, scholarship, ibSubjects, 7 activities, 4 stats
- `more` — IELTS test score, 4 languages with proficiency %, 4 certifications
- `footer` — name, tagline, chips, navLinks, profileLinks

---

## Navigation Structure

```
[Ashraful A*]  Home  About  Experience ▾  Academics ▾  Awards  UWC  More  |  💬  LinkedIn
                                └─ Work Experience          └─ Education
                                └─ Projects                 └─ Publications
                                └─ Volunteering
```

- Logo: last letter "A" in cyan (`text-accent`)
- Sticky with `backdrop-blur-md`, bottom border `#1e2d40`, bg `#0a0f1a/90`
- Dropdowns: CSS `group-hover` via `.nav-group:hover .nav-dropdown` in globals.css
- Active section: `IntersectionObserver` with `rootMargin: "-40% 0px -55% 0px"`
- 💬 icon scrolls to `#about`; LinkedIn icon → `https://www.linkedin.com/in/ashraful132/`
- Mobile: hamburger → full-screen dark overlay with all links

---

## Section IDs (for scroll anchors and nav tracking)

| Section | id |
|---|---|
| Hero | `home` |
| About | `about` |
| Work Experience | `work` |
| Projects | `projects` |
| Volunteering | `volunteering` |
| Education | `education` |
| Publications | `publications` |
| Awards | `awards` |
| UWC | `uwc` |
| More | `more` |

---

## Hover Effects

| Element | Effect |
|---|---|
| Work / Award cards | `border → accent/40`, `box-shadow 0 0 20px #00b4d826`, `translateY(-2px)` |
| Project entries | Left accent border brightens, name → cyan |
| Social link rows | `bg-accent/5`, `↗` nudges right 0.5px |
| Nav links | `text-accent`, `transition-colors 150ms` |
| Dropdown items | `bg-accent/5` + left `border-accent` |
| CTA buttons | `scale(1.02)` + brightness, `200ms` |

---

## Entrance Animations

Each section is wrapped in a `div.animate-section`. On page load, `page.tsx` attaches an `IntersectionObserver` (threshold 0.1) that adds `section-visible` and removes `section-hidden` when a section enters the viewport. The CSS transition is `opacity 0.6s ease, transform 0.6s ease` with `translateY(20px → 0)`.

---

## Profile Photo

Source: `~/Library/Mobile Documents/com~apple~CloudDocs/Documents/Photos 📷/Ashraful Alam/Alam_Ashraful.HEIC`
Converted with: `sips -s format jpeg "Alam_Ashraful.HEIC" --out public/profile.jpg`
Saved to: `public/profile.jpg`

---

## Key Design Decisions

- **UWC is a standalone top-level nav item** — not nested under Academics. It gets its own full section (`#uwc`) because it is the most significant life event.
- **No resume PDF** — intentional. All information is on the page.
- **No Skills section** — content does not warrant one yet.
- **Publications is "Coming Soon"** — `publications.comingSoon = true` in content.ts; renders a placeholder card.
- **System fonts only** — no Google Fonts, no @font-face. Matches the smanahian.com reference.
- **No animation libraries** — all motion is CSS keyframes (`float` orbs in Hero) and Tailwind transitions.

---

## Deployment

Vercel. Connect the GitHub repo and deploy. No environment variables required — this is a fully static export.

```bash
vercel --prod
```
