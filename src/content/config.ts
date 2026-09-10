import { z, defineCollection } from "astro:content";

// One markdown file = one resource. Drop a new .md in src/content/resources
// and it becomes a card, a schema.org entry, and a sitemap URL automatically.
const resources = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    category: z.enum(["food", "shelter", "money", "kids", "health", "talk", "work", "elders"]),
    summary: z.string(),
    description: z.string(),
    tag: z.string().optional(),
    phone: z.string().optional(),
    phoneRaw: z.string().optional(),
    sms: z.string().optional(),
    hours: z.string().optional(),
    address: z.string().optional(),
    website: z.string().url().optional(),
    order: z.number().default(99),
    // Month this listing was last checked, shown as a trust signal.
    verified: z.string(),
  }),
});

export const collections = { resources };
