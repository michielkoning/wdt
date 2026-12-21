# Prerendering, caching and deployment

Check each layer affected by a routing or freshness change.

- **Build** — The `prerender:routes` hook in [nuxt.config.ts](../nuxt.config.ts) reads paginated WordPress links for posts, pages and shows. Review the news prefix, trailing slashes and excluded paths when changing routes. Verify a direct visit to a generated detail URL as well as navigation from its list.
- **Nitro** — Check the endpoint's handler and cache options alongside Nitro storage in the Nuxt config. A fresh browser session can still receive a cached server response.
- **Browser** — Review the PWA precache and runtime caching rules in the Nuxt config. Keep private responses out of both. For offline changes, test a production build after the service worker takes control. Visit a page online, revisit it offline and try an uncached URL to check the fallback.
- **Hosting** — [netlify.toml](../netlify.toml) builds with `pnpm build` and publishes `dist`. Check its headers when changing asset caching, the service worker, the manifest or XML routes.

For protected content, check that the build output and browser caches contain no unlocked data. Verify the unlock response carries `Cache-Control: no-store`.
