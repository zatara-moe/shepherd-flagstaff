// Single source of truth for every need. The home page shows them in four
// groups, in this order: what someone needs today comes first.
//
// To add a need: add it here, add its id to the enum in
// src/content/config.ts, and add its page copy in src/data/needs.ts.
// The build guard fails if a need has no listings.

export const GROUPS = [
  { id: "today", name: "Today" },
  { id: "bills", name: "Bills, health and your rights" },
  { id: "you", name: "Help for you" },
  { id: "getting-by", name: "Getting by" },
] as const;

export const CATEGORIES = [
  // ---- Today
  { id: "food", group: "today", name: "Food", sub: "Free meals today, food boxes, groceries", color: "green",
    icon: `<path d="M4 11h16a8 8 0 0 1-16 0zM12 11V4"/>` },
  { id: "shelter", group: "today", name: "A place to sleep", sub: "Shelters tonight, housing help", color: "blue",
    icon: `<path d="M3 11l9-8 9 8M5 10v10h14V10"/>` },
  { id: "outside", group: "today", name: "Outside or on the road", sub: "Warm places, meals, outreach, your rights", color: "sienna",
    icon: `<path d="M3 20h18M6 20l6-14 6 14M12 6V3"/>` },
  { id: "talk", group: "today", name: "Someone to talk to", sub: "Crisis lines, counseling, prayer", color: "rose",
    icon: `<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/>` },
  // ---- Bills, health and your rights
  { id: "money", group: "bills", name: "Money and bills", sub: "Rent, utilities, benefits, free tax help", color: "amber",
    icon: `<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5h4a2 2 0 1 1 0 4h-2a2 2 0 1 0 0 4h4M12 6v2M12 16v2"/>` },
  { id: "health", group: "bills", name: "Health and recovery", sub: "Clinics, dental, mental health, recovery", color: "teal",
    icon: `<path d="M12 21s-7-5.5-7-11a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 11-7 11z"/>` },
  { id: "legal", group: "bills", name: "Legal help and your rights", sub: "Free lawyers, tenant help, know your rights", color: "indigo",
    icon: `<path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8"/>` },
  { id: "work", group: "bills", name: "Jobs and school", sub: "Job search, training, help for students", color: "slate",
    icon: `<path d="M4 8h16v11H4zM9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 13h16"/>` },
  // ---- Help for you
  { id: "kids", group: "you", name: "Kids and families", sub: "Babies, school, parenting, free fun", color: "purple",
    icon: `<circle cx="9" cy="7" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 20a6 6 0 0 1 12 0M14 20a4 4 0 0 1 7 0"/>` },
  { id: "elders", group: "you", name: "Older adults", sub: "Meals, caregiving, Medicare help", color: "brown",
    icon: `<path d="M9 21v-7a3 3 0 0 1 3-3 3 3 0 0 1 3 3M9 14h6M12 11V3"/>` },
  { id: "disability", group: "you", name: "Disability and neurodivergent", sub: "Autism, ADHD, disability services", color: "olive",
    icon: `<circle cx="12" cy="12" r="9"/><path d="M8 12h.01M16 12h.01M8.5 16a5 5 0 0 0 7 0"/>` },
  { id: "veterans", group: "you", name: "Veterans", sub: "VA care, benefits, housing", color: "sky",
    icon: `<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>` },
  { id: "native", group: "you", name: "Native American families", sub: "Native-led and tribal services", color: "plum",
    icon: `<path d="M12 3c3 4 5 6 5 10a5 5 0 0 1-10 0c0-4 2-6 5-10zM12 13v8"/>` },
  // ---- Getting by
  { id: "transport", group: "getting-by", name: "Getting around", sub: "Buses, rides to appointments", color: "gray",
    icon: `<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 21v-4M16 21v-4M7 14h.01M17 14h.01"/>` },
  { id: "phone", group: "getting-by", name: "Phone, wifi and computers", sub: "Free wifi, computers, phone discounts", color: "cyan",
    icon: `<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>` },
  { id: "pets", group: "getting-by", name: "Pets", sub: "Pet food and low-cost vet care", color: "honey",
    icon: `<circle cx="7" cy="10" r="1.6"/><circle cx="11" cy="6.5" r="1.6"/><circle cx="15" cy="6.5" r="1.6"/><circle cx="18" cy="10" r="1.6"/><path d="M12 12c-3 0-5 3-5 5.5 0 1.5 1.3 2 2.5 2 1 0 1.6-.6 2.5-.6s1.5.6 2.5.6c1.2 0 2.5-.5 2.5-2C17 15 15 12 12 12z"/>` },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];
export const CATEGORY_IDS = CATEGORIES.map((c) => c.id) as unknown as [CategoryId, ...CategoryId[]];

export function categoryById(id: string) {
  return CATEGORIES.find((c) => c.id === id);
}
