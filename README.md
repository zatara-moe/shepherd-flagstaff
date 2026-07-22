# Shepherd Flagstaff

Free help in Flagstaff, Arizona. A dispatcher, not a directory: a person picks
one need and gets a real place, its hours, and a number to call. No account, no
cost, no ads.

Built with Astro. Every resource is one markdown file, so adding or fixing a
listing means editing one small file in GitHub Desktop, no code.

## How it is put together

| Folder / file | What it is |
|---|---|
| `src/content/resources/*.md` | One file per resource. This is the data. |
| `src/categories.ts` | The six needs and their order on the home page. |
| `src/pages/index.astro` | Home. "What do you need?" plus the six choices. |
| `src/pages/[category].astro` | A need page, like `/food/`. Lists real places. |
| `src/pages/all.astro` | Everything on one scrollable page. |
| `src/components/ResourceCard.astro` | The card layout used everywhere. |
| `src/styles/global.css` | The whole look (the Gerah design system). |

The sitemap and the search-engine data (schema.org) are generated from the
markdown. Add a resource and it shows up on its page, in the sitemap, and in
the structured data automatically. Nothing to keep in sync by hand.

## Add or change a resource (no code)

1. In GitHub Desktop, open the repo folder.
2. Go to `src/content/resources/`.
3. To add: copy any `.md` file, rename it (lowercase, dashes), and edit the
   fields. To change: open the file and edit.
4. Save. In GitHub Desktop, write a short summary and click **Commit**, then
   **Push**. Vercel rebuilds in about a minute.

A resource file looks like this:

```markdown
---
title: "Flagstaff Family Food Center"
category: "food"          # food, shelter, money, kids, health, or talk
summary: "The biggest food bank in Northern Arizona"
description: "Hot dinner every day, sack lunches, and emergency food boxes."
tag: "Walk-in"            # optional short label
phone: "(928) 526-2211"   # what people see
phoneRaw: "9285262211"    # digits only, for the call button
hours: "Hot dinner 4-5:30 pm daily."
address: "1903 N. 2nd St, Flagstaff"
website: "https://hotfood.org"
order: 1                  # position within its category
verified: "2026-07"       # year and month you last checked it
---
```

Only `title`, `category`, `summary`, `description`, `order`, and `verified` are
required. Leave out any line you do not have.

### When you check the list

Update the `verified` field to the current month, like `"2026-08"`. The card
shows "Checked August 2026." That date is the trust promise, so keep it honest.

## Run it on your computer (optional)

```
npm install
npm run dev      # preview at localhost:4321
npm run build    # makes the dist/ folder Vercel serves
```

## Deploy

Push to `main`. In Vercel, import the repo with no framework preset changes
(Astro is detected). Build command `npm run build`, output `dist`. Set the
domain to `shepherdflagstaff.com`.

## House rules for copy

- No em dashes in anything a visitor reads.
- Sentence case.
- Say what a place is, not what it is not.
- Read it aloud. It should sound like a calm friend, not a brochure.

A Hope for Americans project.
