# Portfolio Website — Ashraful Alam
**Reference**: smanahian.com (40 screenshots analyzed, full content collected)

## Context
Building a faithful visual and structural clone of smanahian.com for Ashraful Alam — dark navy, cyan accents, dropdown navigation, card layouts, timeline sections. All real content is incorporated. UWC is a standalone top-level nav item. No resume PDF. Profile photo to be converted from HEIC and saved to `public/profile.jpg`.

**Content-first design**: All text, links, scores, and data live exclusively in `data/content.ts`. To update any content in the future, edit only that file — no component code changes needed.

---

## Stack
| | |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS v3 |
| Language | TypeScript |
| Deployment | Vercel |
| Fonts | `system-ui, -apple-system, Segoe UI, sans-serif` |
| Animation | CSS keyframes + Tailwind `transition` (no libraries) |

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

---

## Navigation
```
[Ashraful A*]  Home  About  Experience ▾  Academics ▾  Awards  UWC  More  |  💬  LinkedIn
                                 └─ Work Experience          └─ Education
                                 └─ Projects                 └─ Publications
                                 └─ Volunteering
```
- Last letter of logo in cyan (matching SMAN style)
- Sticky, backdrop blur, bottom border `#1e2d40`
- Dropdowns: CSS `group-hover:` — icon + label + subtitle per sub-item
- Active section: `IntersectionObserver` → highlights current nav item
- Right icons: 💬 scrolls to `#about`, LinkedIn → `https://www.linkedin.com/in/ashraful132/`
- Mobile: hamburger → full-screen overlay

---

## Hero Section
- Headline: `Ashraful Alam —` (white) `Pearson College UWC '27 · Yale Young Global Scholar` (cyan)
- Subline: `Student from Bangladesh · AI & Software · Competitive Programmer` (muted)
- Buttons: `About Me` (solid cyan, scrolls to `#about`) · `GitHub` (ghost, opens `https://github.com/coderAshraful`)
- Background: 3–4 CSS orbs — `position: absolute`, `background: #00b4d8` at 4% opacity, `@keyframes float` with `translateY(±20px)`, staggered durations 12s/16s/20s

---

## Section Map
| Section | `id` |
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

## File Structure
```
portfolio-website/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Nav.tsx
│   ├── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Work.tsx
│   │   ├── Projects.tsx
│   │   ├── Volunteering.tsx
│   │   ├── Education.tsx
│   │   ├── Publications.tsx
│   │   ├── Awards.tsx
│   │   ├── UWC.tsx
│   │   └── More.tsx
│   └── ui/
│       ├── SectionHeader.tsx
│       ├── PillBadge.tsx
│       ├── StatCard.tsx
│       ├── TimelineDot.tsx
│       └── SocialLink.tsx
├── data/
│   └── content.ts          ← ALL content lives here
├── public/
│   └── profile.jpg
├── tailwind.config.ts
├── next.config.ts
└── tsconfig.json
```

---

## Data Layer — `data/content.ts` (detailed)

This is the single source of truth for all portfolio content. Every section reads from here. To update anything — bio, scores, a new job, a new award — edit only this file.

```ts
// ─── TYPES ────────────────────────────────────────────────────────────────

export type SocialLink = {
  label: string        // "GitHub"
  subtitle: string     // "Open source & projects"
  url: string
  icon: string         // icon name or emoji string
}

export type WorkEntry = {
  company: string
  location: string
  type: 'PART-TIME' | 'FULL-TIME' | 'INTERNSHIP' | 'CONTRACT'
  role: string
  dateStart: string    // "Sep 2025"
  dateEnd: string      // "Present"
  description: string
  bullets: string[]
  tags: string[]
  detailsUrl?: string
}

export type ProjectEntry = {
  name: string
  org: string          // "Personal Project" or org name
  date: string         // "Mar 2026"
  description: string
  bullets: string[]
  tags: string[]
  githubUrl?: string
  liveUrl?: string
}

export type VolunteerEntry = {
  role: string
  org: string
  orgUrl?: string
  dateStart: string
  dateEnd: string
  bullets: string[]
}

export type EducationEntry = {
  institution: string
  degree: string
  field: string
  dateStart: string
  dateEnd: string
  grade?: string
  activities?: string[]
  courses?: string[]
}

export type IBSubject = {
  name: string
  level: 'HL' | 'SL'
}

export type Publication = {
  title: string
  venue: string
  date: string
  url?: string
  status?: string      // "RESEARCH" | "UNDER REVIEW" | "PUBLISHED"
}

export type AwardItem = {
  title: string
  issuer: string
  date: string
  description: string
  medal?: 'gold' | 'silver' | 'bronze'
  detailsUrl?: string
}

export type AwardCategory = {
  title: string
  items: AwardItem[]
}

export type UWCActivity = {
  name: string
  role: string
  description?: string
}

export type TestScore = {
  name: string         // "IELTS"
  score: string        // "7.0 / 9.0"
  issuer: string       // "British Council"
  date: string         // "Jul 2024"
}

export type Language = {
  name: string
  level: string        // "Native", "Fluent", "Elementary"
  proficiency: number  // 0–100 for progress bar
}

export type Certification = {
  name: string
  issuer: string
  date: string
  credentialUrl?: string
}

// ─── EXPORTS ──────────────────────────────────────────────────────────────

export const hero = {
  name: 'Ashraful Alam',
  tagline: "Pearson College UWC '27 · Yale Young Global Scholar",
  subline: 'Student from Bangladesh · AI & Software · Competitive Programmer',
  ctaPrimary: { label: 'About Me', href: '#about' },
  ctaSecondary: { label: 'GitHub', href: 'https://github.com/coderAshraful' },
}

export const about = {
  name: 'Ashraful Alam',
  credential: "Pearson College UWC '27 · Yale Young Global Scholar",
  location: 'Victoria, British Columbia, Canada',
  pronouns: 'he/him',
  photo: '/profile.jpg',
  bio: [
    "I'm a student from Bangladesh...",   // full paragraph 1
    "Beyond academics, I'm deeply...",    // full paragraph 2
    "Currently at UWC, I'm building...",  // full paragraph 3
  ],
  badges: [
    { icon: '🌍', label: 'UWC Scholar' },
    { icon: '⭐', label: 'Yale Young Global Scholar' },
    { icon: '📘', label: 'IB Diploma Candidate' },
    { icon: '💻', label: 'Competitive Programmer' },
  ],
  socialLinks: SocialLink[],   // all 7 links
  organizations: [],           // future: clubs, orgs
}

export const work: WorkEntry[] = [ /* 2 entries */ ]
export const projects: ProjectEntry[] = [ /* 2 entries */ ]
export const volunteering: VolunteerEntry[] = [ /* 6 entries */ ]
export const education: EducationEntry[] = [ /* 4 entries */ ]

export const ibSubjects: IBSubject[] = [
  { name: 'Mathematics: Analysis and Approaches', level: 'HL' },
  { name: 'Physics', level: 'HL' },
  { name: 'Economics', level: 'HL' },
  { name: 'English A: Language and Literature', level: 'SL' },
  { name: 'French AB Initio', level: 'SL' },
  { name: 'Chemistry', level: 'SL' },
]

export const publications = {
  papers: [] as Publication[],
  articles: [] as Publication[],
  comingSoon: true,
}

export const awards = {
  stats: [
    { label: 'UWC Scholar' },
    { label: 'Yale YGS' },
    { label: '4× BdMO Winner' },
    { label: 'BD Informatics Top 5' },
  ],
  categories: AwardCategory[],   // 3 categories, 12 total awards
}

export const uwc = {
  school: 'Pearson College UWC',
  location: 'Victoria, BC, Canada',
  dateStart: 'Sep 2025',
  dateEnd: 'May 2027',
  overview: '...',               // narrative paragraph
  scholarship: { amount: '$139,500', description: '...' },
  ibSubjects,                    // reused from above
  activities: UWCActivity[],     // 7 activities
  stats: [
    { value: '155+', label: 'Countries in cohort' },
    { value: '$139,500', label: 'Scholarship awarded' },
    { value: '2 Years', label: 'IB Programme' },
    { value: '1 of 1', label: 'Sole Bangladeshi' },
  ],
}

export const more = {
  testScores: TestScore[],       // 1 entry: IELTS 7.0/9.0
  languages: Language[],         // Bengali, English, French, Hindi
  certifications: Certification[], // 4 certifications
}

export const footer = {
  name: 'Ashraful Alam',
  tagline: "Pearson College UWC '27 · Yale Young Global Scholar",
  location: 'Victoria, BC, Canada',
  chips: [
    "UWC '27",
    'Yale Young Global Scholar',
    '4× BdMO National Winner',
  ],
  navLinks: [...],
  profileLinks: [...],
}
```

**To update content**: open `data/content.ts`, find the relevant exported object, edit the value. Components read directly from these exports — no other files need touching.

---

## Real Content (source of truth for `data/content.ts`)

### Social Links
| Label | URL |
|---|---|
| GitHub | https://github.com/coderAshraful |
| LinkedIn | https://www.linkedin.com/in/ashraful132/ |
| Pearson Email | mailto:aalam52@pearsoncollege.ca |
| Gmail | mailto:ashrafulalam1729@gmail.com |
| Twitter / X | https://x.com/AshrafulAl72242 |
| Instagram | https://www.instagram.com/ash.raa.ful/ |
| Discord | https://discordapp.com/users/1320046603360534609 |

### Bio (3 paragraphs)
1. "I'm a student from Bangladesh, currently pursuing the International Baccalaureate Diploma at Pearson College UWC in Victoria, Canada — selected as the sole Bangladeshi candidate for the Class of 2027 on a fully funded need-based scholarship worth $139,500. My journey has taken me through mathematics olympiads, informatics competitions, and programming contests across Bangladesh."
2. "Beyond academics, I'm deeply interested in artificial intelligence, software development, and using technology to solve real-world problems. I believe in giving back through teaching and mentoring — having served as a Programming Teacher and volunteered with JAAGO Foundation for over 4 years."
3. "Currently at UWC, I'm building software projects, engaging with a community of students from over 150 countries, and working toward applying to top universities. I'm always excited to collaborate on interesting problems!"

### Work Experience
1. **UWC National Committee of Canada** | Student Job | PART-TIME | Sep 2025 – Present | Victoria, BC, Canada
   - Supporting UWC Canada's national committee operations, contributing to selection and promotion of UWC globally.
2. **JAAGO Foundation** | Programming Teacher | INTERNSHIP | Jan 2025 – May 2025 | Dhaka, Bangladesh
   - Taught programming fundamentals to underprivileged students, helping build the next generation of Bangladeshi programmers.

### Projects
1. **University Applications Organizer** | Personal Project | Mar 2026
   - Full-stack web app: track university apps, deadlines, requirements. Clerk auth, per-user data isolation, clean dashboard.
   - Tech: Next.js · TypeScript · Prisma · PostgreSQL · Clerk · Vercel
   - https://github.com/coderAshraful/university-applications-organizer
2. **Infinite Sky** | Personal Project | Mar 2026
   - Web-based game built with vanilla web technologies.
   - Tech: HTML · CSS · JavaScript
   - https://github.com/coderAshraful/Infinite-Sky

### Volunteering (6 entries)
1. UWC Bangladesh — Volunteer | Oct 2024 – Present | Supporting UWC Bangladesh selection process and UWC Day events
2. JAAGO Foundation — Volunteer | Aug 2021 – Present | Youth wing volunteer driving action toward Sustainable Development Goals
3. InclusionX — Instructor | Nov 2024 – Jan 2025 | Teaching and instruction for inclusive education
4. Student Cabinet — Minister of ICT | Feb 2023 – Jan 2024 | Founded the school's first computer club at Hasan Ali Govt. High School
5. Student Cabinet — Minister of Water Resources | Feb 2022 – Jan 2023
6. Hasan Ali Govt. High School Science Club — Executive Committee Member | Jan 2022 – Jan 2024

### Education (newest first)
1. **Pearson College UWC** | IB Diploma, Science | Sep 2025 – May 2027
   - Activities: Programming Club · Global Lunch · College Assembly · Girls on the Move · Badminton · Outrigger Canoeing · Learn to Swim
2. **Dhaka College** | Grade 11, Science | 2024–2025 | GPA 5.0/5.0
3. **Alliance Française de Dhaka** | DELF A1 Tout Public, French | Oct 2024 – Mar 2025
4. **Hasan Ali Government High School** | SSC, Science | 2019–2024 | GPA 5.0/5.0

### IB Subjects
- Mathematics: Analysis and Approaches HL · Physics HL · Economics HL
- English A: Language and Literature SL · French AB Initio SL · Chemistry SL

### UWC Activities (7)
Programming Club · Global Lunch · College Assembly · Girls on the Move · Badminton · Outrigger Canoeing · Learn to Swim

### Publications
None yet — render "Coming Soon" message.

### Awards (12 total, 3 categories)
**Scholarships & Recognition**:
- Fully Funded UWC Scholarship ($139,500) — Pearson College UWC | May 2025
- Yale Young Global Scholars 2026 — Yale University | Dec 2025

**Olympiads & Competitions**:
- Bangladesh Mathematical Olympiad — National Winner | 2022, 2023, 2024, 2025
- Bangladesh Olympiad in Informatics 2025 — 4th National | Feb 2025
- Bangladesh AI Olympiad 2025 — 23rd Preliminary | May 2025
- National High School Programming Contest 2025 — 5th Dhaka Regional | May 2025
- Father Timm Memorial Programming Contest 5.0 — 11th Prelim, 16th National | May 2025
- Father Timm Memorial Programming Contest 4.0 — 26th National | Jun 2024

**Leadership & Other**:
- Novo Theatre Programming Contest 2025 — 1st Place | Apr 2025
- International Art Competition UNEP — 1st Prize | Jun 2024
- National High School Debating Championships — 7th Best Speaker | Jul 2024
- Academic Excellence Award — Ranked 1st, SSC Board Exam | May 2024

### More Section
**Test Scores**: IELTS 7.0/9.0 — British Council | Jul 2024

**Languages**:
- Bengali — Native (100%) · English — Fluent (95%) · French — Elementary (30%) · Hindi — Elementary (25%)

**Certifications**:
1. Introduction to Subagents — Anthropic | Mar 2026
2. AI Python for Beginners — DeepLearning.AI | Jun 2025
3. DELF A1 Tout Public — Alliance Française de Dhaka | Apr 2025
4. 1 Minute Typing Test — Typing.com | Jun 2025

---

## UWC Section Structure
**Header**: "United World Colleges" + subtitle

**Block 1 — Overview** (large card with orb bg):
- School + location + dates + narrative paragraph + scholarship callout

**Block 2 — IB Programme** (card, 2-col subject grid):
- Each subject: name + level badge (HL=cyan, SL=gray)

**Block 3 — Activities** (3-col card grid):
- 7 activities, each: name + role

**Block 4 — Stats row** (4 stat cards):
- 155+ Countries · $139,500 Scholarship · 2 Years IB · 1 of 1 Sole Bangladeshi

**Block 5 — Scholarship card**:
- Amount, description, date

---

## Hover Effects
| Element | Effect |
|---|---|
| Nav links | Cyan text, `transition-colors 150ms` |
| Dropdown items | `bg-cyan-500/5` + left cyan border |
| CTA buttons | `scale(1.02)` + brightness, `200ms` |
| Work / Award cards | `border → #00b4d8/40`, `box-shadow 0 0 20px #00b4d826`, `translateY(-2px)` |
| Project entries | Dot brightens, name underline |
| Social link rows | `bg-cyan-500/5`, `↗` nudges right 2px |
| Timeline dots | `scale(1.3)` + glow ring |

**Entrance animation**: each section fades in + `translateY(20px → 0)` on viewport entry via `IntersectionObserver`.

---

## Mobile Responsiveness
| Section | Mobile (<640px) | Tablet (640–1024px) | Desktop (>1024px) |
|---|---|---|---|
| Nav | Hamburger → overlay | Same | Full horizontal + dropdowns |
| Hero | Centered, buttons stacked | Left-aligned | Full |
| About | Single column | Two columns | 60/38 split |
| Work | Full width | Full width | Full width |
| Projects | Cards, no timeline line | Timeline visible | Full timeline |
| Volunteering stats | 2×2 | 4-col | 4-col |
| Awards grid | 1-col | 2-col | 3-col |
| UWC activities | 1-col | 2-col | 3-col |
| More scores | 1-col | 3-col | 3-col |
| Footer | Stacked | 2-col | 4-col |

---

## Footer
- **Left**: Name + tagline + location
- **Nav col**: Home, Projects, Awards, Publications, Volunteering, UWC, About
- **Profiles col**: GitHub, LinkedIn, Twitter/X, Instagram, Discord
- **Connect icons**: icon row
- **Bottom bar**: `© 2026 Ashraful Alam` + chips: `UWC '27` · `Yale Young Global Scholar` · `4× BdMO National Winner`

---

## Profile Photo
Source: `/Users/ashrafulalam/Library/Mobile Documents/com~apple~CloudDocs/Documents/Photos 📷/Ashraful Alam/Alam_Ashraful.HEIC`
Command: `sips -s format jpeg "Alam_Ashraful.HEIC" --out public/profile.jpg`

---

## SEO (`layout.tsx`)
- `<title>Ashraful Alam — Pearson College UWC '27</title>`
- `<meta name="description" content="Student from Bangladesh at Pearson College UWC...">`
- Open Graph: title, description, image (`/profile.jpg`)
- Schema.org `Person` JSON-LD: name, url, sameAs (GitHub, LinkedIn)

---

## Verification
1. `npm install` → no errors
2. `npm run dev` → all sections load at `localhost:3000`
3. Nav dropdowns + scroll anchors work
4. Active nav tracks scroll
5. Hero CTA buttons correct
6. Profile photo renders in About section
7. Real content matches `data/content.ts`
8. Footer chips: `UWC '27` · `Yale Young Global Scholar` · `4× BdMO National Winner`
9. Publications shows "Coming Soon"
10. Mobile (375px): no overflow, hamburger works
11. `npm run build` → zero errors
12. `vercel --prod` → live
