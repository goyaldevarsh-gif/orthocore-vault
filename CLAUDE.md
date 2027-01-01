# Rules for every pull request

- Every PR that adds or changes something a user can see (pages, tools, checklists, figures, menu, search) must add an entry at the top of `src/content/whatsnew.ts` (newest first, today's date, link with `topic` or `links`). Deep-check batches get one entry per batch.
- Entries with no `topic` show only if dated 2026-12-23 or later; an entry whose `topic` is not in `scope.ts` is hidden.
- `src/content/whatsnew.test.ts` checks ids are unique and the feed is sorted.
