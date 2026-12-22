# Landing page context

## Project

This is the Open Grimoire landing page at `opengrimoire.org`.

Stack:

- Astro
- Tailwind CSS v4 through `@tailwindcss/vite`
- Sitemap integration through `@astrojs/sitemap`
- Package manager: `pnpm`

Useful commands:

- `pnpm dev`
- `pnpm build`
- `pnpm preview`

Always run `pnpm build` after meaningful code or content changes.

## Brand

Use `Open Grimoire` as the company display name.

Keep these exact external identities:

- Domain: `https://opengrimoire.org`
- GitHub organization URL: `https://github.com/opengrimoire`
- X profile URL: `https://x.com/opengrimoire`
- Twitter creator metadata: `@OpenGrimoire`

Footer copyright should use the current build year:

```text
© <year> Open Grimoire
```

Do not add a period after the footer copyright notice.

## Visual direction

The site should feel quiet, editorial, and restrained. Avoid making it feel like a marketing SaaS landing page.

The whole site uses one neutral palette on a single white background, with no colored section backgrounds. Do not reintroduce the old brown and gold colors, or a dark palette: the Open Grimoire mark does not work light on dark.

Colors are tokens in `src/styles/global.css`:

- White: page background and text on dark buttons
- `ink` `#17171F`: headings, primary text and buttons
- `ink-light` `#6F6F7A`: secondary text
- `accent` `#404048`: hero underline and focus outlines
- `surface` `#F4F4F7`: small boxes, such as the install command
- `quiet-border`: subtle structural lines only
- `selection`: text selection highlight

## Typography and fonts

Fonts are self-hosted in `public/fonts`. Keep each font's license text (`*-license.txt`) next to its files, as the SIL Open Font License requires.

Do not reintroduce Google Fonts runtime loading in the HTML. The goal is to reduce visible font swapping.

Current font setup:

- Display: `Cormorant Garamond`
- Body: `Source Serif 4`

The layout preloads the Latin font files in `src/layouts/base.astro`.

## Header and navigation

The navbar is fixed and has a stable `h-16` height.

Section links should keep real hash `href` values as no JavaScript fallback, but normal JavaScript-enabled clicks should scroll without changing the visible URL hash.

Keep reduced-motion handling for smooth scroll behavior.

## Hero

Current hero direction:

- Uppercase headline.
- Text is dark and neutral.
- `for open data` has a neutral dark underline.
- The CTA is a quiet text link, not a filled button.
- The hero uses `min-h-svh`, top padding for the fixed navbar, and a small upward visual offset.

## About section

The About section is centered in the visible area below the fixed navbar.

Do not add reveal or entrance animations to this section.

The three values are:

- Open source
- Local-first
- Community-driven

The small divider line belongs between each value heading and its description, with matching vertical spacing above and below the line.

## Projects section

Project data lives in `src/data/projects.ts`.

Only projects that are usable today are listed, which for now is Ganbaru. Add others when they are ready.

A closing section (`src/components/follow.astro`) says more projects are on the way and links to X and GitHub. Profile URLs live in `src/data/social.ts`.

The section uses the same component as the Ganbaru features, `src/components/showcase.astro`: centered headline, description below, a quiet text link, and an optional full-width animation (`media`). Do not bring back cards, filled project buttons or side-by-side image areas.

A project with its own landing page sets the optional `page` field (for example `/ganbaru/`); its link is then "Learn more" and its structured data `url` points to the page. Projects without a page link to GitHub instead.

GitHub URLs should use the lowercase organization path:

```text
https://github.com/opengrimoire/<repo>
```

The Ganbaru logo (`src/assets/logos/ganbaru.webp`) is a lossless copy of `apps/client/src-tauri/icons/sources/app-icon.png` in the Ganbaru repository.

Project tags and logos are not shown visually. They are used for structured data in `src/pages/index.astro`. Logos are WebP assets imported from `src/assets/logos`. The logos of unlisted projects are kept there for when they are added.

## Project pages

Only Ganbaru has a page so far, at `src/pages/ganbaru/index.astro`.

- Content lives in `src/data/ganbaru.ts`. Feature headlines follow the app's first-run tour (`vaultSetup` messages in the Ganbaru repository), in tour order. Keep them in sync with the app.
- The hero is centered and minimal: icon, name, tagline (no feature summary), and a download picker (`src/components/ganbaru/download-picker.astro`). The picker is a split button: one large download button for the visitor's system, detected in the browser, with a chevron on its right that opens every platform and format. A plain line below shows system, size and version. Without JavaScript the button links to the release page; on unknown or unsupported systems it opens the dropdown. Features follow, then a closing call to action with the same picker.
- Download links are resolved at build time from the latest GitHub release (`src/lib/github-release.ts`), matching asset names by pattern. If the release cannot be read, links fall back to the releases page and the build logs a warning. Set `GITHUB_TOKEN` in the build environment to avoid GitHub's anonymous rate limit.
- Features are stacked and centered, headline only except for the last one ("Free and open source"), which has a description, with no numbers and never in columns. A feature can take an optional `media` field: a looping, silent onboarding animation (`.webm`, `.mp4`, and a `.webp` poster) stored in `public/ganbaru/tour/`. It spans the full width below the feature text, with its height capped so the text and animation fit on screen together.
- Buttons are square like the home page; do not copy the app's rounded button style.
- The navbar links point to home page sections (`/#about`, `/#projects`) on pages other than the home page.

## Deployment

The site is hosted on Cloudflare Workers as static assets, without an Astro adapter or Worker script. Steps are in `README.md`.

- It is not public yet. Do not enable `routes`, `workers_dev` or `preview_urls` in `wrangler.jsonc` unless the user asks to launch.
- Security and cache headers live in `public/_headers`. The Content-Security-Policy only allows files from the site itself: no inline scripts, `style` attributes or external resources. Update it if a change needs more.
- Build scripts of dependencies stay blocked in `pnpm-workspace.yaml`. A new dependency with a build script needs a decision there, or the Cloudflare build fails.
- `src/pages/.well-known/security.txt.ts` generates `security.txt` with an expiry date one year after each build.

## Logos and assets

Some SVG logos are temporary placeholders and may still use old off-palette colors. Do not redesign them unless the user provides replacement logos or explicitly asks.

Favicons and app icons are derived from the mark in `public/logos/opengrimoire.svg`:

All icons use the dark mark (`#17171F`, the `ink` color) on a white (`#FFFFFF`) tile, the same in light and dark themes. Do not use a white version of the mark; its fine details do not hold up.

- `public/icon.svg`: rounded white tile, favicon for modern browsers.
- `public/favicon.ico`: 16, 32, and 48 px version of the same rounded tile, fallback for browsers without SVG favicon support.
- `public/apple-touch-icon.png` (180 px), `public/icon-192.png`, and `public/icon-512.png`: full-bleed white square with the mark inside the maskable safe zone, used by iOS and `public/manifest.webmanifest`.

If the mark changes, regenerate all of these together so they stay consistent.

The current placeholder filenames include both older and newer slug variants. Do not delete old logo files unless the user asks for cleanup.

## Motion

There are no content reveal or card entrance animations.

Allowed motion:

- Smooth scroll for same-page navigation.
- Small hover color transitions.
- Feature animations on project pages. They play only while visible and stay on their poster frame when the visitor prefers reduced motion.

Respect `prefers-reduced-motion`.

## Accessibility and SEO

Keep SEO metadata, canonical URL, sitemap support, and JSON-LD structured data intact.

Keep `public/llms.txt` in sync with visible site content. Any change to the hero copy, mission, values, project names, project descriptions, project repository URLs or official external links should update `public/llms.txt` in the same change.

Interactive elements should have visible keyboard focus states.

Project links should keep project-specific `aria-label` values.

Do not hide visible keyword text for SEO. If metadata is needed, prefer structured data.
