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

## X-ray measure and templating (`/tools/xray`)
A page of its own, not a calculator registry entry. Filed once under General (`toolIndex.ts`), linked from Home, the menu and the top of the Tools page.
- Measurement sets live in `src/lib/xray/protocols.ts`; the maths in `src/lib/xray/geometry.ts`; tests in `xray.test.ts`. Never add a row without a normal range printed in a book and a `src` line. A value with no printed range is `info`.
- Manual tapping only. No AI landmark detection. The picture is drawn into a canvas (EXIF dropped), never uploaded or stored.
