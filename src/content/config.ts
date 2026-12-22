import { z, defineCollection } from "astro:content";

// One markdown file = one place. Drop a new .md in src/content/resources
// and it becomes a card on its need page(s), its own page at
// /place/<file-name>/, a schema.org entry, a search result, a sitemap URL,
// and a line in llms.txt. Nothing to keep in sync by hand.
const NEEDS = [
  "food", "shelter", "outside", "talk",
  "money", "health", "legal", "work",
  "kids", "elders", "disability", "veterans", "native",
  "transport", "phone", "pets",
] as const;

// Structured hours drive the "Open now" badge. Only fill these in when the
// place itself publishes the hours. Days: Mo Tu We Th Fr Sa Su.
const hoursRow = z.object({
  days: z.array(z.enum(["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"])).min(1),
  opens: z.string().regex(/^\d{2}:\d{2}$/),
  closes: z.string().regex(/^\d{2}:\d{2}$/),
});

const resources = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    category: z.enum(NEEDS),
    // Other need pages this place should also appear on.
    also: z.array(z.enum(NEEDS)).default([]),
    summary: z.string(),
    description: z.string(),
    // What kind of place this is. Picks the right schema.org type.
    kind: z.enum(["nonprofit", "government", "clinic", "line", "online", "school"]).default("nonprofit"),
    tag: z.string().optional(),
    // Show the tag only on these need pages (leave out to show it everywhere).
    tagOn: z.array(z.enum(NEEDS)).optional(),
    phone: z.string().optional(),
    phoneRaw: z.string().optional(),
    sms: z.string().optional(),
    hours: z.string().optional(),
    open: z.array(hoursRow).optional(),
    // The last date the place has told us it keeps its hours on holidays too.
    openHolidaysUntil: z.string().optional(),
    open247: z.boolean().default(false),
    address: z.string().optional(),
    website: z.string().url().optional(),
    // Plain "what to expect" and "what to bring" lines for the place page.
    expect: z.string().optional(),
    bring: z.string().optional(),
    languages: z.string().optional(),
    // Spanish text for /es/ pages. Names, numbers and addresses stay as above.
    es: z.object({
      summary: z.string(), description: z.string(),
      tag: z.string().optional(), hours: z.string().optional(), expect: z.string().optional(),
      bring: z.string().optional(), languages: z.string().optional(),
    }).optional(),
    order: z.number().default(99),
    // Month this listing was last checked, shown as a trust signal.
    // The build stops if any listing goes more than 6 months unchecked.
    verified: z.string().regex(/^\d{4}-\d{2}$/),
  }),
});

export const collections = { resources };
