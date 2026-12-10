# OrthoCore Vault

**Master the Fundamentals. Practice with Evidence.** A mobile-first, installable PWA for orthopaedic surgeons and residents:
guideline- and evidence-linked condition pathways for Trauma and Cold orthopaedics, with Quick and Detailed reading modes.

> Educational reference. Recommendations are summarised in our own words from named guidelines and trials, each with a link to the source. It does not replace clinical judgement or local protocols.

## What's in v2 (December 2026 pivot)

| Area | State |
|---|---|
| Home dashboard (header with menu, logo, What's new bell, profile; hero; search with voice; Trauma / Cold cards; Guidelines, Pathways, Evidence, Tools) and the ☰ menu with every screen (ObGynVault-style, no bottom tabs) | Done |
| What's new feed on Home; a scheduled check on the 1st and 16th of each month opens a PR with new, sourced guideline entries | Done |
| Verify / Review flow (Matches source / Found a problem, editor verification, Team verification page), doctor profile and Firebase sign-in, Expert AI (answers only from cited topics) | Restored from v1 |
| Global search grouped by Conditions, Pathways, Guidelines, Evidence, References (`/` shortcut on desktop) | Done |
| Trauma hierarchy (anatomical categories first, then other trauma categories) and Cold subspecialty cards | Done |
| Condition page: Quick / Detailed modes, key points, 11 numbered sections, "Why it matters" fundamentals, cited recommendation cards | Done |
| Full topics: **Distal Radius Fracture**, **ACL Injury** | Done |
| Interactive pathways: distal radius treatment decision, ACL rehab-first vs reconstruct | Done |
| Guidelines Library with filters (society, subspecialty, country, year, type, status) | Done (14 documents) |
| Evidence Updates feed (landmark trials + guideline changes) | Done (7 items) |
| Clinical Tools: distal radius reduction check (AAOS/BOAST thresholds) | Done; other tools listed as planned |
| Workspace, bookmarks, recently viewed, theme, default reading mode (on device) | Done |
| ~50 other conditions | Navigable stubs ("Coming soon") |

## Content rules

- Every `rec` block (a treatment recommendation) must cite a reference id in `src/content/references.ts`; tests fail otherwise.
- References are checked against the publisher or PubMed page before they are added. Never invent a citation.
- Guideline text is paraphrased, never copied. Strength labels are the issuing body's own.
- Fundamentals and classification may draw on textbooks (cited by chapter). Figures come from published books or papers (in `public/figures/`) and always carry a "Courtesy:" line; we do not draw our own diagrams. Where no suitable figure is available a `figneed` placeholder names the figure needed.

## Code map

```
src/content/types.ts         content model (topics, sections, blocks, guidelines, pathways)
src/content/topics/*.ts      full topics (distal-radius.ts, acl.ts)
src/content/taxonomy.ts      Trauma / Cold categories + planned stub topics
src/content/references.ts    verified reference registry
src/content/guidelines.ts    Guideline Library entries
src/content/evidence.ts      Evidence Updates feed
src/content/pathways.ts      interactive decision pathways
src/components/              Shell (tabs, drawer, sidebar), blocks, figures
src/pages/                   screens
archive/                     everything from v1 (see archive/README.md)
```

Adding a topic: copy `src/content/topics/acl.ts`, keep the 11 sections in order, register it in `src/content/index.ts`, remove its stub from `taxonomy.ts`, run `npm test`.

## Develop

```bash
npm ci
npm run dev      # local dev server
npm test         # content integrity + search + calculator tests
npm run build    # typecheck + production build (PWA, offline precache)
```

Stack: Vite 5, React 18, TypeScript, vite-plugin-pwa, lucide-react, Firebase (optional sign-in, verification, Expert AI; see docs/FIREBASE_AI_PLAN.md), HashRouter (works from any sub-path). Deploys to GitHub Pages from `main` via `.github/workflows/deploy.yml`.

## Archive

The v1 "Resident Handbook" (88 draft topics, image briefs, review checklists) is preserved under `archive/`. `archive/V1_CONTENT.md` has every v1 topic in one markdown file.

## Brand

Primary logo with tagline: `assets/branding/orthocore-logo-primary-tagline.png` (app icons are cut from its shield). Alternate (lock shield, no tagline): `assets/branding/orthocore-logo-alternate-lock.png`.
