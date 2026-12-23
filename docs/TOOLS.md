# Tools: how they are filed (read before adding a tool)

`src/content/toolIndex.ts` builds one index from the existing registries. Do NOT list a tool anywhere else.

- Add a calculator to `calculators.ts`, a classification to `classifications*.ts`, a checklist to `checklists.ts`, and add its id to `LIVE_CALC_IDS` (calculators) in `scope.ts` as before.
- It is filed automatically by AREA (Arthroplasty, Arthroscopy, Trauma, General) and TYPE (calculator, classification, checklist, videos):
  - calculator `group`: `periop` -> General; groups in `TRAUMA_CALC_GROUPS` -> Trauma; `scopy` -> Arthroscopy; others -> Arthroplasty
  - classification and checklist `joint`: `trauma` -> Trauma, `scopy` -> Arthroscopy, else Arthroplasty
- Override on the tool itself with optional `area: 'arthroplasty'|'arthroscopy'|'trauma'|'general'` and `tag: 'Sub-group heading'`.
- A tool used by several areas goes in ONE area (usually General). Never copy it.
- Search names for a tool go in `TOOL_NAMES` in `src/lib/search.ts`. Search results show type and area.
- Tool ids and URLs (`/tools/:id`, `/classifications/:id`, `/checklists/:id`, `/videos`) never change.
- Tools home `/tools?a=<area>&t=<calc|cls|chk|video>&q=<text>`; old `?s=calculators` and `?s=trauma` still work.
