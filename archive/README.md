# Archive: OrthoCore Vault v1 ("Resident Handbook")

In December 2026 the app pivoted to a guideline- and evidence-based clinical reference
(see the root README). Nothing from v1 was deleted; it all lives here.

| Path | What it is |
|---|---|
| `V1_CONTENT.md` | **Every v1 topic in one consolidated markdown file** (88 topics, all sections, Quick + Detailed text, quizzes, references). Start here. |
| `v1/src/` | The full v1 React app source, including the content files in `v1/src/content/` |
| `v1/docs/` | v1 consultant review checklist, image briefs, handover notes, Firebase plan |
| `v1/assets/`, `v1/public/assets/` | v1 image library and the few generated figures |
| `v1/scripts/` | v1 doc generators and the script that produced `V1_CONTENT.md` |
| `v1/cloudflare/` | v1 Cloudflare worker experiment (unused). Firebase rules and the Firebase plan were moved back to the root (`firestore.rules`, `docs/`) because sign-in and verification are live again. |

The archived code is not built or type-checked (it is outside `tsconfig.json` `include`).
To rebuild `V1_CONTENT.md`, run `npx vite-node archive/v1/scripts/dump-archive.ts` from the repo root.
