# Shepherd Flagstaff

Free help in Flagstaff, Arizona, built for a phone. A person picks one need
and gets a real place, its hours, a number to call, directions, and the
month we last checked it. Plus fire, flood, snow and outage guides, prayer
for a hard moment, and free games for kids. No account, no cost, no ads.

Version 4.1 (December 2026). Built with Astro.

## How it is put together

| Folder / file | What it is |
|---|---|
| `src/content/resources/*.md` | One file per place. This is the data. |
| `src/categories.ts` | The 16 needs, their groups and order on the home page. |
| `src/data/needs.ts` | Each need page's title, intro, tips and questions. |
| `src/data/safety.ts` | Flood, fire, snow and outage guides, and emergency notices. |
| `src/data/family.ts` | Links to our other free sites, their icons, and the lists on the hard hours, kids and Around Flagstaff pages. |
| `src/data/start.ts` | The "start here" box at the top of the six most urgent need pages: one place, one sentence. |
| `src/data/tonight.ts` | The week of free meals and food box stops, and dated holiday notes, for the Free meals and Get warm pages. Re-check and update `CHECKED` at least every 6 months. |
| `src/data/art.ts` | The open-door pictures: which page gets which, the crop, and the description in both languages. |
| `src/pages/` | Home, need pages, a page per place, safety, emergency, prayer, kids' games, free things to do, about. |
| `scripts/prebuild.mjs` | The guards, and the llms.txt writer. Runs before every build. |
| `src/styles/global.css` | The whole look, including night mode. |

Each place automatically gets: a card on its need page(s), its own page at
`/place/<file-name>/`, a search result, schema.org data, a sitemap entry
dated by its "verified" month, and a line in `llms.txt`.

## Add or change a place (no code)

1. In GitHub Desktop, open the repo folder.
2. Go to `src/content/resources/`.
3. To add: copy any `.md` file, rename it (lowercase, dashes), and edit it.
   To change: open the file and edit.
4. Commit and push. The site rebuilds in about a minute.

```markdown
---
title: "Flagstaff Family Food Center"
category: "food"              # the main need (see src/categories.ts)
also: ["outside"]             # optional: other need pages to show on
kind: "nonprofit"             # nonprofit, government, clinic, line, online, school
summary: "Hot dinner every day, no paperwork"
description: "A free hot dinner every day..."
tag: "Walk-in"                # optional short label
phone: "(928) 526-2211"       # what people see
phoneRaw: "9285262211"        # digits only, what the phone dials (",307" for an extension)
hours: "Hot dinner 4-5:30 pm daily."
open: [{"days": ["Mo","Tu","We","Th","Fr"], "opens": "08:00", "closes": "17:00"}]  # optional, drives "Open now"
open247: true                 # optional, for places open around the clock
address: "1903 N. 2nd St, Flagstaff"
website: "https://hotfood.org"
expect: "Optional line for the place page."
bring: "Optional: what to bring."
order: 1                      # position within its main need
verified: "2026-11"           # year and month you last checked it
---
```

Only fill in `open` when the place itself publishes those hours.

## The weekly listing check

Every Monday morning GitHub opens the web page behind each listing and
compares it with ours: does the page open, is our phone number on it, are our
hours on it. It runs by itself. Nobody has to be signed in to anything.

- **Something changed:** it opens one GitHub issue, "Listings that need a
  look", assigned to the repo owner, so GitHub emails it. New findings are
  added to the same issue.
- **We were wrong:** fix the listing file and set `verified` to this month.
- **It's fine as it is:** close the issue. Next week those pages count as correct.
- **Full report:** `checks/report.md`, including the places that can only be
  checked by phone. Run it any time from the Actions tab, "Weekly listing
  check", "Run workflow".
- **A better page to read** than a listing's website goes in `checks/pages.json`.

It never edits a listing, its hours or its `verified` month. A page that opens
doesn't prove the hours are right, so a person still decides.

## The guards (the build stops if any fail)

1. A place goes more than 6 months without a check. Update `verified`.
2. The phone number shown doesn't match the number the button dials.
3. A need has no places.
4. Visitor text has an em dash, mentions Shepherd of the Hills, or calls
   Hope for Americans a nonprofit.
5. A family link points outside our own sites.
6. An emergency notice is set to run more than 31 days.
7. A share picture or open-door picture is missing or too heavy.

Run them alone with `npm run guards`.

## English and Spanish

Every page is in both languages: `/food/` and `/es/food/`. The language
button in the header switches between them, and search engines are told
the two pages are translations of each other (hreflang).

- Listing text in Spanish lives in each listing's `es:` line (summary,
  description, and tag/hours/expect/bring when the English has them).
  Names, phone numbers and addresses are shared.
- Need-page copy: `src/data/needs.es.ts`. Safety guides: `src/data/safety.es.ts`.
  Family links: `src/data/family.es.ts`. Buttons and labels: `src/i18n.ts`.
- The build stops if a listing is missing its Spanish, so /es/ never shows
  half-English cards.

## Share pictures

Each need, guide and main page has its own 1200x630 picture in
`public/og/` (English) and `public/og/es/` (Spanish). If you add a need,
re-run `scripts/generate_og_images.py`; the build stops if one is missing.

## The open-door pictures

One rule: gold line on night (`#16181a`), red only for the door. Pictures
live in `public/img/art/` as webp, under 120 KB each (the build checks), with
a smaller `-sm` copy for phones. To add one, put the file there, describe it
in `src/data/art.ts`, and give it a page in `NEED_ART` in the same file.

## Live warnings (no upkeep)

The yellow bar at the top of every page comes straight from the National
Weather Service. It shows only while an alert is active for Flagstaff
(flood, fire weather, winter storm, wind and so on), links to the matching
guide on this site, and disappears by itself when the alert ends. Nobody
has to turn it on or off.

There are no hand-written notices. `NOTICES` in `src/data/safety.ts` is
left empty on purpose; if one is ever added, it must expire within 31 days.

## House rules for copy

- No em dashes in anything a visitor reads.
- Sentence case. Plain words.
- Say what a place is, not what it is not.
- Every number checked against the place's own site or an official source.

## Run it on your computer (optional)

```
npm install
npm run dev      # preview at localhost:4321
npm run build    # guards, then the dist/ folder
```
