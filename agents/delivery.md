# Prerendering, caching and deployment

Check each layer affected by a routing or freshness change.

- **Build** — The `prerender:routes` hook in [modules/prerender.ts](../modules/prerender.ts) reads paginated WordPress links for posts, pages and shows. Review the news prefix, trailing slashes and excluded paths when changing routes. Verify a direct visit to a generated detail URL as well as navigation from its list.
- **Nitro** — Check the endpoint's handler and cache options alongside Nitro storage in the Nuxt config. A fresh browser session can still receive a cached server response.
- **Browser** — Review the PWA precache and runtime caching rules in the Nuxt config. Keep private responses out of both. For offline changes, test a production build after the service worker takes control. Visit a page online, revisit it offline and try an uncached URL to check the fallback.
- **Hosting** — [netlify.toml](../netlify.toml) builds with `pnpm build` and publishes `dist`. Check its headers when changing asset caching, the service worker, the manifest or XML routes.

For protected content, check that the build output and browser caches contain no unlocked data. Verify the unlock response carries `Cache-Control: no-store`.

## Content Security Policy

Keep the static CSP in [netlify.toml](../netlify.toml). The `/*` rule applies to files served by Netlify, including prerendered HTML. Check Nitro responses and runtime errors separately. They do not inherit this header.

- Nuxt uses inline script elements for the import map, configuration and date formatting. The `script-src-elem` exception also permits injected script blocks. Treat WordPress HTML as untrusted. Keep external scripts same-origin, inline event handlers disabled and `unsafe-eval` out of the policy.
- Inline styles support Nuxt and WordPress formatting. WDT uploads use the public and test hosts. The component library fetches icons from the two Iconify API hosts. The ticket shop is the only allowed frame origin.
- Before adding an origin, reproduce the browser request and document its purpose. Allow only the required origin in the relevant directive. Ordinary links and server-side WordPress requests need no browser permission.

On a fresh Netlify deploy preview, compare the response header with the TOML on the homepage, archive and a prerendered show. Test direct visits, client navigation, archive search, icons, images, ticket dialogs, forms and service worker registration. Confirm that a cross-origin script, an inline event handler and `eval()` are blocked. Check that existing cache and content-type headers remain intact.

The preview toolbar frame and a caught JavaScript capability check can trigger CSP reports. Verify their source before changing the policy. Keep the remaining coverage gaps tracked in [issue #25](https://github.com/michielkoning/wdt/issues/25).
