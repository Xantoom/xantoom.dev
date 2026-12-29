# AGENTS.md

Guide for AI coding agents (Claude Code, Codex, Cursor…) working on xantoom.dev.
The whole codebase is written by agents: keep it consistent with what is already here.

## Project

Personal site of Xantoom: a blog (guides, best game settings, optimization, explainers)
and one page per app (Vixely, Vixion, Vixeeny). French is the default language, English
is a full translation, more languages must stay easy to add.

Static Astro site deployed to Cloudflare Workers (static assets only, no server code).

## Commands

Always use Bun.

| Command                                        | What it does                                                                      |
| ---------------------------------------------- | --------------------------------------------------------------------------------- |
| `bun install`                                  | Install dependencies                                                              |
| `bun run dev`                                  | Dev server on http://localhost:4321 (draft posts are visible here)                |
| `bun run build`                                | Production build to `dist/`                                                       |
| `bun run preview`                              | Serve the production build locally                                                |
| `bun run preview:cf`                           | Serve `dist/` with Wrangler as on Cloudflare, `_headers` applied (needs Node.js)  |
| `bun run fmt`                                  | Format with oxfmt (`.astro`, `.ts`, `.css`, `.md`, `.mdx`, `.json`)               |
| `bun run lint`                                 | `bun lint`, then the design system's own lint                                     |
| `bun run check`                                | Type check, `.astro` included (`bun check` + `@astrojs/ts-content-mapper`)        |
| `bun run verify`                               | Everything CI runs: format check, lint, types, build                              |
| `bun run deploy`                               | Manual build and `wrangler deploy` (normally CI deploys, see below)               |
| `bun run new-post`                             | Create a draft article in both languages (see "Writing an article")               |
| `xantoom-design visual http://localhost:4321/` | Capture phone/wide × light/dark screenshots + overflow/errors via `agent-browser` |

Run `bun run verify` before calling a change done. CI runs the same steps on every push
and pull request; a push to `main` that passes them is deployed to production
(`.github/workflows/ci.yml`). Never deploy around a failing check.

Notes:

- `bun fmt` does not support `.astro` files, so formatting uses oxfmt directly.
- Types go through `bun check` (with `--runExternalCode` for `.astro` files), never `tsc`. `astro check` does not
  support TypeScript 7: do not add `@astrojs/check` back. `bun lint` cannot pass `--runExternalCode`, so the
  lint is not type-aware.

## Structure

```
src/
  content/              Markdown/MDX content (see "Content" below)
  content.config.ts     Collection schemas (Zod): the source of truth for frontmatter
  i18n/config.ts        Locales, translated URL segments, localePath()
  i18n/ui.ts            Interface strings per locale, categories, date formatting
  lib/                  content helpers, site constants, RSS, OG image rendering
  layouts/              BaseLayout (html shell, header, footer)
  views/                Page bodies, shared by every locale
  pages/                Routes only: thin files that pick a locale and render a view
  components/           UI components; components/mdx/ = components usable in articles
  styles/               The site's own layer over xantoom-design: global, prose (articles), forms, status pages
public/                 Copied as is: icons, robots.txt, _headers (security headers)
```

Routes live in `src/pages/` (French, no prefix) and `src/pages/en/`. They stay thin:
all markup goes in `src/views/`, so a page exists once whatever the number of languages.

## Content

### Articles

One folder per article and per language, so images sit next to the text:

```
src/content/blog/fr/<slug>/index.mdx
src/content/blog/fr/<slug>/capture.png
src/content/blog/en/<slug>/index.mdx
```

- The folder name is the URL slug (`/blog/<slug>/`, `/en/blog/<slug>/`). Slugs may differ
  between languages; translations are linked by the same `translationKey`.
- Frontmatter is validated by `src/content.config.ts`. `description` is 50 to 200
  characters (used for SEO and share cards).
- `draft: true` hides a post from the production build (still visible with `bun run dev`).
- `##` and `###` headings build the table of contents automatically.
- `src/content/blog/*/guide-de-style|style-guide` is the reference draft that uses every
  element. Read it before writing a post.

#### Writing an article

1. `bun run new-post <fr-slug> [en-slug] [--category=<key>]` creates both `index.mdx`
   files as drafts, with the same `translationKey`.
2. Write the French text, put images next to it, check it with `bun run dev`.
3. Translate it in the English file.
4. Remove `draft: true` from both files, run `bun run verify`, push to `main`: CI deploys.

Components available in MDX without importing them:

- `<Figure src={img} alt="…" caption="…" />` for an imported local image (optimized to AVIF/WebP).
- `<Video src="/media/x.webm" gif alt="…" />` for a muted looping video instead of a GIF
  (files go in `public/media/`). Without `gif`, a normal video with controls.
- `<YouTube id="…" title="…" />`: nothing is loaded from YouTube before the click.
- `<Callout type="note|tip|warning" title="…">…</Callout>`.
- `<Settings title="…" rows={[{ name, value, why?, highlight? }]} />` for settings tables.

Technologies in a project's `stack` get an icon from `src/lib/stack.ts`; add new names there.

Code blocks are highlighted by Shiki at build time, with light and dark themes.

#### Best settings guides (`category: settings`)

- Use the French and English NVIDIA G-SYNC articles as structural examples. Write impersonally
  throughout, including titles, descriptions, captions and tables. Avoid first person singular
  and plural, personal preferences and direct address in every language.
- Start the body with `## Les réglages en bref` in French and `## Settings at a glance` in English.
  Group short bullets by menu in setup order. Use `Option → **value**` and include any condition
  that changes the choice. The summary should be usable on its own.
- Follow with sections explaining the goal, the trade-offs, where to find each option and how
  to check the result. Cover exceptions and per-game overrides where relevant.
- Research every setting before recommending it. Check current official documentation, release
  notes and localized menus for names, paths, available values, dependencies and version or
  hardware limits. Use reproducible independent tests for performance claims. Link sources
  near the advice they support. Identify estimates and starting points, and omit unverified claims.
- Cross-check the summary, explanations, tables, calculators and translations for consistent
  values, units and exceptions before publishing.

### Projects

`src/content/projects/<locale>/<slug>.md`. `logo` names the app's logo in `xantoom-design/brand/`
(without `.svg`). `order` sets the position in lists,
`colors` tints the project tile and its page.
`platforms` takes keys from `src/lib/platforms.ts` (`web`, `windows`, `macos`, `linux`,
`docker`), each shown with its icon. The latest GitHub release of `repo` is fetched at
build time (`src/lib/github.ts`) and shown as the version, so never write a version in a file.
Versions are updated by hand, on request: `gh workflow run ci.yml --ref main` builds and deploys
the site with the latest ones (any push to main does too). No scheduled or automatic rebuild.
A repository without releases simply shows no version.

### Fixed pages

About, legal notice and privacy policy are Markdown in `src/content/pages/<locale>/`.
The About page is MDX and lists the apps with `<AppList />` (`components/mdx/AppList.astro`).

## Adding a language

1. `src/i18n/config.ts`: add it to `LOCALES`, `LOCALE_META` and every entry of `SEGMENTS`.
2. `src/i18n/ui.ts`: add the dictionary and the category labels (`bun run check` lists
   what is missing).
3. `astro.config.mjs`: add it to `i18n.locales`.
4. Copy `src/pages/en/` to `src/pages/<locale>/` and replace `"en"` with the new locale,
   renaming files to the translated segments.
5. Add content under `src/content/*/<locale>/`.

## Rules

- **Privacy:** no cookies, no third-party requests on page load except the cookieless
  Cloudflare Web Analytics beacon (production builds only, `BaseHead.astro`). Fonts are
  self-hosted (Astro Fonts API): Geist for text, Geist Mono for code, as in every Xantoom app. Anything embedded from another site loads only after a
  user action (see `YouTube.astro`). The only browser storage is `localStorage["x-theme"]`.
  If this ever changes, update the privacy pages in both languages.
- **Security:** Astro generates a hash-based CSP (`security.csp` in `astro.config.mjs`).
  No inline `<script>` that is not processed by Astro, no `eval`, no external scripts.
  Response headers are in `public/_headers`.
- **Performance:** static HTML first, JavaScript only for small progressive enhancements in component `<script>`
  tags. No UI framework unless a feature truly needs one.
- **Design:** the Xantoom design system (`xantoom-design`): load its skill and the `frontend-design` skill before any
  UI work, and follow them (tokens, components, accessibility, motion, sizes, icons). Raw colours only for a project's
  brand colours from content. Anything useful beyond this site goes to xantoom-design, once proposed and agreed.
- **Icons:** `<Icon name="…" />` inlines them at build time: Lucide names (`"arrow-right"`), `"si:…"` for brands
  (Simple Icons). Flags come from `xantoom-design/flags` (`<Flag code="fr" />`), always next to the language's name.
- **Copy:** plain, short and explanatory. No marketing tone, no slogans, no claim that only restates a default (e.g.
  "no cookies" outside the privacy page). Never address the reader ("tu", "vous", "you"): write impersonally; the author
  may speak as "je"/"I" outside best settings guides.
- **Legal:** the author's full name appears only once, as GDPR data controller in
  `src/content/pages/*/privacy.md` (art. 13). The legal notice stays anonymous (LCEN art. 1-1).
- **i18n:** every visible string goes through `useTranslations()`; never hardcode French
  or English in a component.
- **Repository hygiene:** this repo is public. No brainstorming, plans or scratch notes in
  tracked files. Working notes go in `docs/`, which is git-ignored.
- Code and comments are in English. Content is written in French first, then translated.
