# Session Log

---

## Session 1 — 2026-03-29

**Goal**: Build the complete portfolio website from scratch, implementing everything in `plans/00-initial-build.md`.

### Pre-build analysis

- Read and internalized `plans/00-initial-build.md` in full (all sections, design tokens, content, file structure, hover effects, mobile breakpoints).
- Fetched [smanahian.com](https://smanahian.com) and analyzed its HTML structure, color scheme, typography, layout, and component patterns.
- Analyzed all 40 screenshots of smanahian.com from `~/Desktop/nahian/` for visual reference — confirmed dark navy + cyan design language, card layouts, left-border project entries, 3-column award grids, and dropdown navigation structure.

### What was built

**Scaffolding**
- Created Next.js 14 (App Router) project with TypeScript and Tailwind CSS.
- Converted profile photo from HEIC to JPEG: `sips -s format jpeg "Alam_Ashraful.HEIC" --out public/profile.jpg`.
- Configured `tailwind.config.ts` with all custom design tokens (`bg`, `surface`, `border`, `primary`, `muted`, `accent`, `accent-hover`, `badge-gold/silver/bronze`) and keyframe animations (`float`, `fadeInUp`).
- Rewrote `app/globals.css` with CSS custom properties, scrollbar styling, section entrance animation classes (`.section-hidden` / `.section-visible`), dropdown CSS, and `.tag-pill` utility class.

**Data layer**
- Created `data/content.ts` — complete single source of truth for all content with full TypeScript types for every data shape (`WorkEntry`, `ProjectEntry`, `VolunteerEntry`, `EducationEntry`, `IBSubject`, `Publication`, `AwardItem`, `AwardCategory`, `UWCActivity`, `TestScore`, `Language`, `Certification`, `SocialLink`).
- Populated all real content: 2 work entries, 2 projects, 6 volunteering entries, 4 education entries, 6 IB subjects, 12 awards across 3 categories, 7 UWC activities, 4 stats, 1 IELTS score, 4 languages, 4 certifications, 7 social links, footer chips.

**UI primitives** (`components/ui/`)
- `SectionHeader.tsx` — cyan h2 + muted subtitle
- `PillBadge.tsx` — 6 variants: default, hl, sl, gold, silver, bronze
- `StatCard.tsx` — value + label card
- `TimelineDot.tsx` — pulsing timeline dot with hover glow
- `SocialLink.tsx` — full SVG icon set (GitHub, LinkedIn, mail, Twitter, Instagram, Discord) + icon+label+subtitle row

**Components**
- `Nav.tsx` — sticky, `backdrop-blur-md`, `#0a0f1a/90` bg, bottom border `#1e2d40`. Logo "Ashraful A" with last letter in cyan. Dropdowns via CSS `group-hover`. `IntersectionObserver` active section tracking (`rootMargin: "-40% 0px -55% 0px"`). 💬 icon → `#about`. LinkedIn icon → profile. Mobile: hamburger → full-screen overlay with all items including dropdown sub-items.
- `Hero.tsx` — large headline (white name, cyan tagline), muted subline, two CTA buttons (solid cyan "About Me", ghost "GitHub"). Three floating CSS orbs (`position: absolute`, `#00b4d8` at 3–4% opacity, `filter: blur(60px)`, staggered `float` keyframe animations at 12s/16s/20s).
- `About.tsx` — 60/40 grid split. Left: name block, 3 bio paragraphs, 4 badge pills. Right: `next/image` profile photo with `aspect-[4/5]`, social links card with all 7 links.
- `Work.tsx` — 2 cards with type badges (PART-TIME=cyan, INTERNSHIP=gold), bullet points, tag pills, hover glow + lift.
- `Projects.tsx` — 2 entries with left vertical accent border, date badge, description, bullets, tags, GitHub links.
- `Volunteering.tsx` — 4-stat summary row, then timeline with vertical line and dot indicators, 6 entries.
- `Education.tsx` — 4 cards with institution emoji icons, degree, field, grade, activities chips.
- `Publications.tsx` — "Coming Soon" placeholder (centered card, 📄 icon).
- `Awards.tsx` — summary stat row (4 items), then 3 categories each with a 3-column card grid. Medal icons 🥇🥈🥉, colored borders per medal tier.
- `UWC.tsx` — 5 blocks: (1) overview card with orb background + scholarship callout, (2) IB subjects 2-col grid with HL/SL pill badges, (3) activities 3-col grid with name/role/description, (4) 4-stat row, (5) scholarship highlight block.
- `More.tsx` — test scores grid, language cards with progress bars (0–100%), certifications list.
- `Footer.tsx` — 4-column layout (brand+chips, nav links, profile links, connect icons), bottom bar with copyright and chip links.

**App shell**
- `app/layout.tsx` — SEO title/description, Open Graph (title, description, image), Schema.org `Person` JSON-LD (name, url, sameAs GitHub + LinkedIn, affiliation Pearson College UWC), `metadataBase` set.
- `app/page.tsx` — assembles all sections in order (`home → about → work → projects → volunteering → education → publications → awards → uwc → more`). `useEffect` attaches `IntersectionObserver` to `.animate-section` wrappers for viewport-triggered fade-in + `translateY(20px → 0)` entrances.

### Build result

```
npm run build → ✓ Compiled successfully, zero TypeScript errors, zero lint errors
Route (app) /   20.1 kB   107 kB first load JS
```

### Dev server

Running at `http://localhost:3002` (ports 3000 and 3001 were occupied by other processes).

### Files created / modified

| File | Action |
|---|---|
| `tailwind.config.ts` | Modified — full custom token set |
| `app/globals.css` | Rewritten — design tokens, animations, utilities |
| `app/layout.tsx` | Rewritten — SEO, OG, JSON-LD |
| `app/page.tsx` | Rewritten — section assembly + scroll animations |
| `data/content.ts` | Created — 500+ lines of typed content |
| `components/Nav.tsx` | Created |
| `components/Footer.tsx` | Created |
| `components/sections/Hero.tsx` | Created |
| `components/sections/About.tsx` | Created |
| `components/sections/Work.tsx` | Created |
| `components/sections/Projects.tsx` | Created |
| `components/sections/Volunteering.tsx` | Created |
| `components/sections/Education.tsx` | Created |
| `components/sections/Publications.tsx` | Created |
| `components/sections/Awards.tsx` | Created |
| `components/sections/UWC.tsx` | Created |
| `components/sections/More.tsx` | Created |
| `components/ui/SectionHeader.tsx` | Created |
| `components/ui/PillBadge.tsx` | Created |
| `components/ui/StatCard.tsx` | Created |
| `components/ui/TimelineDot.tsx` | Created |
| `components/ui/SocialLink.tsx` | Created |
| `public/profile.jpg` | Created (converted from HEIC) |
| `package.json` | Modified — renamed from `portfolio-temp` |

### Not done (deferred)

- Vercel deployment (`vercel --prod`) — not requested yet.
- Git commits — not requested yet.
