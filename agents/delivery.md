# Prerendering, caching and deployment

Check each layer affected by a routing or freshness change.

- **Build** — The `prerender:routes` hook in [nuxt.config.ts](../nuxt.config.ts) reads paginated WordPress links for posts, pages and shows. Review the news prefix, trailing slashes and excluded paths when changing routes. Verify a direct visit to a generated detail URL as well as navigation from its list.
- **Nitro** — Check the endpoint's handler and cache options alongside Nitro storage in the Nuxt config. A fresh browser session can still receive a cached server response.
- **Browser** — Review the PWA precache and runtime caching rules in the Nuxt config. Keep private responses out of both. For offline changes, test a production build after the service worker takes control. Visit a page online, revisit it offline and try an uncached URL to check the fallback.
- **Hosting** — [netlify.toml](../netlify.toml) builds with `pnpm build` and publishes `dist`. Check its headers when changing asset caching, the service worker, the manifest or XML routes.

For protected content, check that the build output and browser caches contain no unlocked data. Verify the unlock response carries `Cache-Control: no-store`.

## Content Security Policy

Keep the baseline in the global `netlify.toml` header. Nuxt reads it at build time for Nitro HTML responses. During prerendering the Nitro plugin records SHA-256 hashes for Nuxt's import map, configuration and date formatting scripts. The Netlify build plugin adds the distinct hashes to the static policy after each build. Use a full Netlify build for deployment. Uploading `dist` alone skips this step.

Only trust framework-generated scripts in the head and body suffix. Never collect hashes from the rendered page body, which includes WordPress HTML. JSON payloads and structured data are inert. If Nuxt changes its generated scripts, inspect the output before adjusting the collector.

- Styles allow inline CSS for Nuxt's embedded stylesheets, loading indicator and WordPress formatting. Script execution remains restricted.
- Images use the site origin and public and test WDT uploads. Fonts are downloaded at build time and served locally.
- Production pages embed the ticket shop at `https://shop.ikbenaanwezig.nl`. Social links are ordinary navigation. The bundled Iconify client in `@m11g/library` fetches archive and form icons from `api.iconify.design` with `api2.iconify.design` as fallback. WordPress API requests, service workers and manifests stay on the site origin.

Before adding a source, verify the browser request, identify its resource type and document why the exact origin is needed. Check a fresh draft deploy after rebuilding. Compare the CSP on static pages, runtime pages and errors. Test hydration, archive filters, media, ticket dialogs, forms and service worker registration in a clean browser. Confirm an unapproved inline script and a script from an unrelated origin are blocked. Check the existing cache and content type headers too.
