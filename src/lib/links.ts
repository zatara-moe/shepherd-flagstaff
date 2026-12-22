import { lp, type Lang } from "../i18n";
// Rows for links to our own pages. The icon follows from the page.
const ICON: Record<string, string> = { "free-meals": "food", "warm-tonight": "winter", "hard-hours": "quiet" };
export const pageRows = (links: string[][], lang: Lang) => links.map(([to, name, sub]) => {
  const parts = to.replace(/#.*/, "").split("/").filter(Boolean), page = parts[parts.length - 1];
  return { href: lp(lang, to), icon: ICON[page] ?? page, name, sub };
});
