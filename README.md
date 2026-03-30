# Ashraful Alam — Portfolio Website

Personal portfolio for Ashraful Alam — Pearson College UWC '27, Yale Young Global Scholar, competitive programmer, and AI & software enthusiast from Bangladesh.

**Live**: [ashrafulalam.dev](https://ashrafulalam.dev) (once deployed)

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3
- **Fonts**: System fonts (`system-ui, -apple-system, Segoe UI`) — no external font loading
- **Animation**: Pure CSS keyframes and Tailwind transitions
- **Deployment**: Vercel

---

## Design

Dark navy + cyan accent theme. Inspired by [smanahian.com](https://smanahian.com).

| Token | Value |
|---|---|
| Background | `#0a0f1a` |
| Surface | `#0f1623` |
| Accent | `#00b4d8` |
| Text | `#f1f5f9` |

---

## Sections

- **Hero** — name, tagline, animated floating orbs
- **About** — bio, profile photo, badges, social links
- **Work Experience** — professional roles
- **Projects** — software projects with GitHub links
- **Volunteering** — community service timeline
- **Education** — academic history with IB subjects
- **Publications** — coming soon placeholder
- **Awards** — 12 awards across 3 categories with medal badges
- **UWC** — deep-dive on Pearson College UWC: overview, IB programme, activities, stats, scholarship
- **More** — IELTS score, language proficiency, certifications
- **Footer** — nav, profiles, chips

---

## Running Locally

```bash
git clone https://github.com/coderAshraful/portfolio-website
cd portfolio-website
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Updating Content

**All content lives in `data/content.ts`** — it is the single source of truth for every section. To update a bio paragraph, add a new award, or change a social link, edit only that file. No component code changes needed.

---

## Deploying to Vercel

1. Push to GitHub
2. Import the repo in [vercel.com](https://vercel.com)
3. Deploy — no environment variables required

Or via CLI:

```bash
npm install -g vercel
vercel --prod
```

---

## Project Structure

```
app/            # Next.js App Router (layout, page, globals.css)
components/
  Nav.tsx       # Sticky nav with dropdowns and mobile hamburger
  Footer.tsx    # 4-column footer
  sections/     # One file per page section
  ui/           # Reusable primitives (PillBadge, SectionHeader, etc.)
data/
  content.ts    # All content — edit this file to update anything
public/
  profile.jpg   # Profile photo
```

---

## License

Personal portfolio — all rights reserved. Code structure may be referenced freely; content and identity belong to Ashraful Alam.
