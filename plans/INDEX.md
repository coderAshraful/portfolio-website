# Plans Index

This directory contains implementation plans for the portfolio website. Each plan covers a distinct phase of work.

---

## Plans

| File | Title | Status | Session |
|---|---|---|---|
| [00-initial-build.md](00-initial-build.md) | Initial Build — Full Portfolio | ✅ Completed | 2026-03-29 |

---

## 00-initial-build.md — Completed 2026-03-29

**Scope**: Build the entire portfolio from scratch — scaffold, design tokens, data layer, all 10 sections, nav, footer, SEO.

**Reference**: smanahian.com (40 screenshots analyzed + live site fetch)

**Outcome**: All sections implemented, `npm run build` passes with zero errors, dev server running at `localhost:3002`.

**Verification checklist from the plan**:
- [x] `npm install` → no errors
- [x] `npm run dev` → all sections load
- [x] Nav dropdowns + scroll anchors work
- [x] Active nav tracks scroll
- [x] Hero CTA buttons correct
- [x] Profile photo renders in About section
- [x] Real content matches `data/content.ts`
- [x] Footer chips: `UWC '27` · `Yale Young Global Scholar` · `4× BdMO National Winner`
- [x] Publications shows "Coming Soon"
- [x] `npm run build` → zero errors
- [ ] `vercel --prod` → live (not yet deployed)

---

## Future Plans (ideas)

These are not yet written. Possible future work:

- `01-deploy.md` — Vercel deployment, custom domain setup
- `02-polish.md` — visual refinements after first browser review
- `03-contact-form.md` — add a working contact form (Resend / Formspree)
- `04-analytics.md` — add privacy-friendly analytics (Plausible / Umami)
