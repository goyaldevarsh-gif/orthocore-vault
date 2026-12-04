# OrthoCore Vault

**The Orthopaedic Resident's Handbook** — a fast, offline-first PWA for orthopaedic residents (JR1–SR): casualty, ward, OPD and OT in one organised, searchable reference.

> **Educational reference only.** Not a substitute for consultant judgement or institutional protocols. Every topic shows its sources and review status; content marked *Draft* has not yet been reviewed by a consultant.

## Status — Phase 1 (core app + Casualty & Emergency)

| Area | State |
|---|---|
| Navigation: Home, Library, Bookmarks, More; workflow tiles; casualty pathway | Done |
| Universal search (abbreviations, UK/US spelling, snippet → jumps to section, predictive suggestions, history, department filter) | Done |
| Quick / Detailed mode — global, remembered, keeps reading position | Done |
| Reading & display settings (font, heading size, line spacing, density, light/dark/system, images) | Done |
| Topic page: contents outline, collapsible sections, checklists, flowcharts (step-through + full chart), knowledge checks, copyable templates, references, review panel, related, prev/next, notes, bookmarks, share, print | Done |
| Casualty & Emergency: 13 topics | Draft — awaiting consultant review |
| Toolkit: GCS, Shock Index (unit-tested) | Done (draft review) |
| XP, daily streak, medals (on-device only) | Done |
| PWA: manifest, service worker, offline for all content | Done |
| Phases 2–7 (ward, casting, OPD, OT, anatomy, biomechanics, implants, imaging, full toolkit) | Planned — listed honestly in the Library, no placeholder content |

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # unit + content-integrity tests
npm run build      # type-check + production build → dist/
npm run preview    # serve the build (service worker active)
```

## Deploy

`.github/workflows/deploy.yml` runs the tests, builds and publishes to GitHub Pages on every push to `main`.
GitHub Pages for a **private** repository needs a paid GitHub plan; otherwise make the repository public, or deploy `dist/` to Netlify / Vercel / Cloudflare Pages (static, no server needed). In *Settings → Pages* set **Source: GitHub Actions**.
The build uses a relative base and hash routing, so it works under any sub-path.

## Content architecture

```
src/content/
  types.ts          shared model: Topic → Section → { safety, quick, detailed } blocks
  references.ts     verified reference library (no citation from memory)
  assets.ts         illustration register + image-generation briefs
  departments.ts    11 departments (10 from the brief + Implants & Prosthesis)
  workflows.ts      Casualty / Ward / OPD / OT pathways
  tools.ts          toolkit registry
  casualty/*.ts     phase-1 topics
```

* **One content database, two presentation depths.** Each section has `quick` blocks (what to do) and `detailed` blocks (why and how). `safety` blocks show in **both** modes so warnings can never be hidden.
* Block types: paragraph, list, steps, interactive checklist, red flags, warning, pearl, evidence note, common mistakes, table, flowchart, concept block (Understand → Why → Principles → Application → Correlation), knowledge check, figure, copyable template, tool link.
* `src/content/content.test.ts` fails the build if any reference, related topic, tool, figure or flowchart link is broken, a table is not rectangular, a flowchart has unreachable nodes, or a topic is missing review metadata.

## Adding a topic

1. Create `src/content/<dept>/<topic>.ts` exporting a `Topic` (copy an existing one).
2. Add every source to `references.ts` with full citation and edition/version — verified, never from memory.
3. Register it in `src/content/index.ts`.
4. `npm test` — fix anything the integrity tests report.
5. Keep `review.status: 'draft'` until a consultant reviews it; then set `consultant-reviewed`, `reviewer`, `reviewedOn`.

## Images

No image is invented. Missing illustrations show a labelled placeholder with a ChatGPT image-generation brief (see `docs/IMAGE_BRIEFS.md`). Put finished files in `public/assets/<folder>/`, then update the asset entry (`file`, `source`, `licence`, `status`). Generated images stay `generated-unreviewed` until checked.

See also `docs/CONTENT_REVIEW.md` for the consultant review checklist.

## Credits

Patterns for search, topic contents and integrity tests adapted from the author's ObGynVault project. Icons: [Lucide](https://lucide.dev) (ISC). Logo and brand assets: approved OrthoCore Vault brand (`assets/branding/`).
