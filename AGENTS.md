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
- X profile URL: `https://x.com/OpenGrimoire`
- Twitter creator metadata: `@OpenGrimoire`

Footer copyright should use the current build year:

```text
© <year> Open Grimoire
```

Do not add a period after the footer copyright notice.

## Visual direction

The site should feel quiet, editorial, and restrained. Avoid making it feel like a marketing SaaS landing page.

Current palette:

- White: `#FFFFFF`
- Primary text and dark background: `#2D2725`
- Secondary text and dark supporting color: `#483927`
- Gold accent: `#DBA32F`
- Quiet structural border exception: `#E6E2DF`

Use gold as an accent, not as body text on white. `#DBA32F` does not pass contrast for normal or large text on white.

The quiet border color is allowed only for subtle structural lines, such as the navbar bottom border.

## Typography and fonts

Fonts are self-hosted in `public/fonts`.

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
- Text is dark for accessibility.
- `for open data` has a gold underline.
- The CTA is a quiet text link, not a filled button.
- The hero uses `min-h-svh`, top padding for the fixed navbar, and a small upward visual offset.

Avoid making the gold accent text on white.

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

Current order:

1. Ganbaru
2. Finance Grimoire
3. Labor Grimoire
4. Datasmith
5. Federated Guild
6. Readsonance

GitHub URLs should use the lowercase organization path:

```text
https://github.com/opengrimoire/<repo>
```

Project tags are not shown visually. They are used for structured data in `src/pages/index.astro`.

Project entries include a required `logo` field. Project icons are imported WebP assets from `src/assets/logos` so Astro can optimize them:

```ts
import appLogo from "../assets/logos/app-name.webp";

logo: {
  src: appLogo,
  alt: "App name icon",
}
```

The project layout is designed for app screenshots. Use the optional `screenshot` field when screenshots are available:

```ts
screenshot: {
  src: "/screenshots/app-name.png",
  alt: "App name interface screenshot",
}
```

A project with its own landing page sets the optional `page` field (for example `/ganbaru/`). Its card then shows a filled "Learn more" link to that page and a quiet "Source" link to GitHub, and its structured data `url` points to the page. Projects without a page keep the "View on GitHub" button.

## Project pages

Only Ganbaru has a page so far, at `src/pages/ganbaru/index.astro`.

- Content lives in `src/data/ganbaru.ts`. Feature texts follow the app's first-run tour (`vaultSetup` messages in the Ganbaru repository), in tour order. Keep them in sync with the app.
- The hero is centered and minimal: icon, name, tagline (no feature summary), and a download picker (`src/components/ganbaru/download-picker.astro`). The picker is a split button: one large download button for the visitor's system, detected in the browser, with a chevron on its right that opens every platform and format. A plain line below shows system, size and version. Without JavaScript the button links to the release page; on unknown or unsupported systems it opens the dropdown. Features follow, then a closing call to action with the same picker.
- Download links are resolved at build time from the latest GitHub release (`src/lib/github-release.ts`), matching asset names by pattern. If the release cannot be read, links fall back to the releases page and the build logs a warning. Set `GITHUB_TOKEN` in the build environment to avoid GitHub's anonymous rate limit.
- Features are stacked and centered, headline above description, with no numbers and never in columns. A feature can take an optional `media` field: a looping, silent onboarding animation (`.webm`, `.mp4`, and a `.webp` poster) stored in `public/ganbaru/tour/`. It spans the full width below the feature text, with its height capped so the headline, description and animation fit on screen together.
- One white background with no colored section backgrounds. Buttons are square like the home page; do not copy the app's rounded button style.
- The page uses `theme="ganbaru"` on the base layout. It remaps the shared color tokens to the Ganbaru app's light palette in `src/styles/global.css`, so the navbar, footer and fonts stay the same with different colors. Do not use a dark palette here: the Open Grimoire mark does not work light on dark.
- The navbar links point to home page sections (`/#about`, `/#projects`) on pages other than the home page.

## Logos and assets

Some SVG logos are temporary placeholders and may still use old off-palette colors. Do not redesign them unless the user provides replacement logos or explicitly asks.

Favicons and app icons are derived from the mark in `public/logos/opengrimoire.svg`:

All icons use the dark mark (`#2D2725`) on a white (`#FFFFFF`) tile, the same in light and dark themes. Do not use a white version of the mark; its fine details do not hold up.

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

Repeated project GitHub links should keep project-specific `aria-label` values.

Do not hide visible keyword text for SEO. If metadata is needed, prefer structured data.
