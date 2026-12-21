# WDT Toneel frontend

## Token efficiency

- Default to direct execution without delegation.
- Use specialists only for independently verifiable work.
- Use the smallest sufficient model and reasoning effort.
- Prefer targeted file reads and concise command output.
- Avoid rereading unchanged files and instructions.
- Run targeted checks during implementation.
- Run expensive integration checks once per completed feature unless intermediate verification is necessary.
- Avoid duplicate verification across agents.
- Keep progress updates and final reports concise.
- Recommend a fresh session when the task changes substantially.

## Task guides

Read the relevant guides before editing. Follow more than one when a change crosses layers.

- [Pages and components](agents/app.md) covers Dutch routes, UI, styling and filters.
- [Nitro and WordPress](agents/api.md) traces requests, ACF transformations, shared types and RSS consumers.
- [Prerendering, caching and deployment](agents/delivery.md) covers build routes, Nitro, the service worker and Netlify.

## Scope and layout

- This repository is the Dutch-language WDT Toneel site. It uses Nuxt, Vue, TypeScript, and Zod. WordPress supplies content through its REST API, including ACF data for productions.
- Keep frontend changes in this repository. The WordPress backend is in the sibling `../backend/` directory. Coordinate changes to the WordPress API, plugins, or configuration when a frontend change depends on them.
- Use `app/pages/` for pages, `app/components/` for UI, `app/composables/` for reusable app logic, and `app/assets/css/` for site styles. Dutch translations live in `i18n/locales/nl.json`.
- Use `server/api/` for Nitro endpoints, `server/schemas/` for parsing upstream payloads, and `server/utils/` for server helpers. Put contracts used by both the app and server under `shared/`. The RSS feed lives under `server/routes/`.

## Implementation

- Follow the nearby Vue `<script setup lang="ts">` and kebab-case template conventions. Reuse existing wrappers, components from `@m11g/library`, CSS custom properties, and media queries.
- Use Nuxt auto-imports where available in the file's scope. Keep explicit imports for dependencies outside that scope and use names that avoid collisions with DOM types.
- Write all visitor-facing app text in Dutch and store it in `i18n/locales/nl.json`, including accessibility labels, form messages, empty states and page metadata. Use flat, descriptive camelCase keys at the JSON root, such as `noActivityFound` and `subscribeToOurNewsletter`. Avoid nested objects and dotted keys.
- Nuxt I18n uses `experimental.typedOptionsAndMessages: 'default'` to generate types from the Dutch locale. Reuse existing keys with `$t()` in templates and `t()` from `useI18n()` in scripts. Use interpolation and pluralization for dynamic text. Keep WordPress content in WordPress.
- For WebMCP forms, keep `tooldescription` and `toolparamdescription` in English and keep `toolname` stable when editing copy.
- Always fetch WordPress content through the site's internal `/api/` endpoints in pages, components, composables and server routes, including RSS feeds. Keep upstream requests and payload parsing behind those endpoints. For example, use `$fetch('/api/shows')` in the shows feed. Extend the endpoint and its schema when additional fields are needed.
- Validate request inputs and WordPress payloads with Zod at the server boundary. Preserve existing API URLs, response shapes, and filter behavior when changing internals. For new schema-derived API contracts, infer types from the response schema and use that same schema for OpenAPI when needed.
- Keep WordPress credentials server-side. For password-protected pages, send passwords from the browser in a POST body and let WordPress verify them. Keep passwords out of logs and protected content out of prerendered payloads and shared caches. Use an uncached response with `Cache-Control: no-store` for unlocked content.

## Local checks

- Use pnpm and the checked-in lockfile. Start local development with `pnpm dev`. Set `NUXT_API_URL` to the WordPress base URL with a trailing slash. The local backend is typically `http://wdt.local/`.
- Run `pnpm exec nuxt prepare` if generated Nuxt types are missing or stale. For a scoped type check, run `pnpm exec vue-tsc --noEmit -p .nuxt/tsconfig.app.json`, or use the matching `server`, `shared`, or `node` config for the code touched.
- Run `pnpm exec eslint <changed files>` and Stylelint on changed CSS or Vue styles when applicable. The package lint scripts run with `--fix`, so prefer targeted commands when checking a small change.
- Check the affected page or endpoint when changing routes, data fetching, or caching. Use `pnpm build` for production integration checks when WordPress is reachable. Check `netlify.toml` for the deployment command and publish directory.
- Keep generated files and local credentials out of commits, including `.nuxt/`, `.output/`, `dist/`, and `.env`.
