# Usability pass (phone, 375 px)

Method: walk each real scenario on a 375 px viewport and count taps from the Home screen to the answer.
Home dashboard is owned by another thread and is not touched here.

## Changed

| # | Scenario | Before | After |
|---|----------|--------|-------|
| 1 | Open fracture on the ward: Gustilo grade | ☰ → Tools → scroll to Calculators → Gustilo (4 taps plus scrolling) | Open the topic, tap "Gustilo–Anderson open fracture grade" in **Use now** (1 tap from the topic) |
| 2 | Ankle injury: Ottawa rule or the right slab | Search or ☰ → Tools → Calculators / Finder (3–4 taps) | 1 tap from the Ankle Fracture topic |
| 3 | Pre-op hip fracture: risk score | ☰ → Tools → Nottingham score | 1 tap from the Hip Fracture topic (NHFS, TAD) |
| 4 | Calculator to its topic | Only 3 of 19 tools linked back | Every tool lists the topics that use it ("Used in") |
| 5 | Search: abbreviations (DHS, TKA, TKR, ORIF, CTEV, POP, DVT, RTA, VAC, CS, bedsore…) | Many returned nothing | About 90 resident abbreviations and everyday names map to topics |
| 6 | Search: typos ("scaphiod", "compartmnt", "supracondyler") | No results | Found (edit distance up to 1–2 by word length) |
| 7 | Search: splints | Splint finder not searchable | 21 finder entries searchable by injury, device or "spica", "boxer" |
| 8 | Reopen what you were reading | Menu → Recently viewed | Search screen shows Recent and Bookmarked first (search icon is on every page) |
| 9 | Topic on a phone: time to the answer | Reading bar plus mode switch pushed the Quick card about 500 px down | Reading bar is one row and sits below the Quick card; **Use now** row sits above it |

"Use now" links live in `src/content/related.ts` (not in the topic files) and a test checks that every id exists.

## Changed (round 2)

| # | Scenario | Before | After |
|---|----------|--------|-------|
| 10 | Typing in casualty with a gloved or busy hand | Keyboard only | Mic button in search (where the phone supports speech recognition; needs a connection) |
| 11 | Put a score in the case note | Retype it | "Copy result" on every calculator |
| 12 | Open a calculator, read the topic, come back | Form wiped | Answers kept while the app stays open |

## Checked and fine

- Offline: the service worker precaches all JS, CSS, HTML, PNG and WebP (65 files, about 2.4 MB), so every topic, tool and figure opens offline after the first visit.
- Quick card exists for all 31 complete topics.

## Remaining (ranked)

1. Pre-OT / OT / post-OT checklists as one-screen tick lists (the content thread owns new topics, so this needs a go-ahead).
4. Offline indicator and "last updated" stamp in Settings.
5. Home shortcuts for Casualty and Ward round (waiting for the Home thread).
6. Finder result: add "Related tools" (Ottawa, compartment warning) inside the page.
