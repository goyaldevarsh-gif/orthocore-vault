# OrthoCore Vault

**Clinical Knowledge Platform.** A mobile-first, installable PWA for orthopaedic surgeons and residents:
guideline- and evidence-linked condition pathways for Trauma and Cold orthopaedics, with Quick and Detailed reading modes.

> Educational reference. Recommendations are summarised in our own words from named guidelines and trials, each with a link to the source. It does not replace clinical judgement or local protocols.

## What's in v2 (December 2026 pivot)

| Area | State |
|---|---|
| Shell: Home dashboard, 5 bottom tabs (Home, Explore, Pathways, Saved, Profile), hamburger drawer on mobile, persistent left sidebar on desktop | Done |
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
- Fundamentals and classification may draw on textbooks (cited by chapter). Figures and tables from any source carry a credit line.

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

Stack: Vite 5, React 18, TypeScript, vite-plugin-pwa, lucide-react, HashRouter (works from any sub-path). Deploys to GitHub Pages from `main` via `.github/workflows/deploy.yml`.

## Archive

The v1 "Resident Handbook" (88 draft topics, image briefs, review checklists) is preserved under `archive/`. `archive/V1_CONTENT.md` has every v1 topic in one markdown file.
