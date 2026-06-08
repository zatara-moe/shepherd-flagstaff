# Shepherd Flagstaff

A free, single-file resource directory for Flagstaff, Arizona: food, shelter, money help, kids, health, and someone to talk to. No account, no cost, open to everyone.

## What this is

One self-contained `index.html` (no build step, no framework install). React-free: plain HTML, CSS, and vanilla JavaScript with a hash-based router. Four sections render as tabbed views: Resources, Crisis, Scripture, About.

## Files

| File | Purpose |
|------|---------|
| `index.html` | The entire app. Edit this directly; it is the source of truth. |
| `404.html` | Branded not-found page that bounces to home. |
| `og-image.png` | 1200x630 social share card (Facebook, iMessage, WhatsApp, Slack, X). |
| `favicon.svg` / `favicon-32.png` | Browser tab icons (vector + raster fallback). |
| `icon-180.png` | Apple touch icon (Add to Home Screen on iOS). |
| `icon-192.png` / `icon-512.png` | PWA / Android install icons. |
| `manifest.webmanifest` | PWA manifest: name, colors, icons, standalone display. |
| `sitemap.xml` | Single-URL sitemap for search engines. |
| `robots.txt` | Allows all crawlers, points to the sitemap. |
| `vercel.json` | Cache-control headers so the CDN never serves a stale page. |

## Deploy to Vercel via GitHub

1. Create a new GitHub repo (or use the existing `shepherdflagstaff` repo).
2. Add every file in this folder to the repo **root** (not inside a subfolder).
3. Commit and push.
4. In Vercel: New Project, import the repo. No framework preset needed (it is static). Build command: none. Output directory: root.
5. Set the production domain to `shepherdflagstaff.com`.

## After deploy, verify

- View source on the live URL and confirm the build marker comment near the top (`<!-- build: launch-ready-... -->`) matches this commit. If it does not, the CDN served a stale copy; redeploy.
- Paste the live URL into the share-debugger of one platform (e.g. Facebook Sharing Debugger or a test iMessage) to confirm `og-image.png` renders.
- Tap each bottom tab (Resources, Crisis, Scripture, About) and confirm each loads.
- On a phone, use Add to Home Screen and confirm the icon and standalone launch work.

## Editing later

- Edit `index.html` directly. After any edit, bump the build-marker comment date so GitHub and Vercel register a change and rebuild.
- Hard rules to preserve on every edit: no em dashes anywhere; no mention of any specific church; keep the Hope for Americans footer credit; phrase help as an invitation, not a negation.

## Legacy URLs (old indexed pages)

The previous site had separate pages (`/about.html`, `/resources.html`, `/scripture.html`, `/helpers.html`) that Google indexed. The new app is a single page with hash routes (`/#about`). To avoid 404s and preserve search ranking, `vercel.json` contains permanent (301) redirects that send each old URL to `/?p=<section>`. On load, the app reads the `?p=` parameter, routes to the matching section, and rewrites the address bar to the clean `/#<section>` form. Helpers was merged into Resources, so `/helpers.html` redirects there. If you add or rename sections, update both the `redirects` block in `vercel.json` and the `valid` list in the legacy-redirect script near the bottom of `index.html`.
