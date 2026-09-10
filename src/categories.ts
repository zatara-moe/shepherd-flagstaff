// Single source of truth for the six needs. Order here is the triage order
// on the homepage: most urgent survival needs first.
export const CATEGORIES = [
  {
    id: "food",
    name: "Food",
    sub: "Food banks, free meals, groceries",
    color: "green",
    // Simple bowl icon
    icon: `<path d="M4 11h16a8 8 0 0 1-16 0zM12 11V4"/>`,
  },
  {
    id: "shelter",
    name: "Shelter",
    sub: "A safe place to sleep, housing help",
    color: "blue",
    icon: `<path d="M3 11l9-8 9 8M5 10v10h14V10"/>`,
  },
  {
    id: "money",
    name: "Money help",
    sub: "Rent, utility bills, emergency funds",
    color: "amber",
    icon: `<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5h4a2 2 0 1 1 0 4h-2a2 2 0 1 0 0 4h4"/>`,
  },
  {
    id: "kids",
    name: "Kids and families",
    sub: "Childcare, school help, parenting",
    color: "purple",
    icon: `<path d="M4 19V8l8-4 8 4v11M9 19v-6h6v6"/>`,
  },
  {
    id: "health",
    name: "Health",
    sub: "Clinics, dental, mental health, recovery",
    color: "teal",
    icon: `<path d="M12 21s-7-5.5-7-11a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 11-7 11z"/>`,
  },
  {
    id: "talk",
    name: "Someone to talk to",
    sub: "Counseling, peer support, crisis lines",
    color: "rose",
    icon: `<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/>`,
  },
  {
    id: "work",
    name: "Work and legal help",
    sub: "Job search, free legal aid, workforce services",
    color: "indigo",
    icon: `<path d="M4 8h16v11H4zM9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 13h16"/>`,
  },
  {
    id: "elders",
    name: "Older adults and disability",
    sub: "Senior services, caregiving, Medicare help",
    color: "brown",
    icon: `<path d="M9 21v-7a3 3 0 0 1 3-3 3 3 0 0 1 3 3M9 14h6M12 11V3"/>`,
  },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export function categoryById(id: string) {
  return CATEGORIES.find((c) => c.id === id);
}
