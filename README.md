# Open Grimoire landing page

Landing page for [opengrimoire.org](https://opengrimoire.org), built with Astro and Tailwind CSS v4.

## Development

```bash
pnpm install
pnpm dev
```

## Build and preview

```bash
pnpm build
pnpm preview
```

To test the build in Cloudflare's local runtime, with the real headers, redirects and 404 page:

```bash
pnpm build
pnpm wrangler dev
```

## Deployment

The site is a static Cloudflare Worker (`wrangler.jsonc`). Cloudflare builds and deploys every push to `main` with `pnpm build` and `pnpm wrangler deploy`.

Set `GITHUB_TOKEN` as a build secret, so reading the latest Ganbaru release does not hit GitHub's anonymous rate limit. A fine-grained token with read-only access to public repositories is enough.

### Launch

The site has no public address until these steps are done:

1. Uncomment `routes` in `wrangler.jsonc` and push to `main`. Cloudflare creates the DNS record and certificate.
2. In Cloudflare, redirect `www.opengrimoire.org` to `opengrimoire.org` and turn on "Always Use HTTPS".
3. Create a deploy hook for `main` and call it after each Ganbaru release, because download links are resolved at build time.
4. Submit `https://opengrimoire.org/sitemap-index.xml` to Google Search Console.

## License

The code is under the [MIT License](LICENSE). The fonts in `public/fonts` are under the SIL Open Font License 1.1; each font's license text is next to its files.
