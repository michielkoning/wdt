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

- [Pages and components](agents/app.md) covers Dutch routes, [page error handling](agents/app.md#page-error-handling), UI, styling and filters.
- [Nitro and WordPress](agents/api.md) traces requests, ACF transformations, shared types and RSS consumers.
- [Prerendering, caching and deployment](agents/delivery.md) covers build routes, Nitro, the service worker and Netlify.

## Scope and layout

- This repository is the Dutch-language WDT Toneel site. It uses Nuxt, Vue, TypeScript, and Zod. WordPress supplies content through its REST API, including ACF data for productions.
- Keep frontend changes in this repository. The WordPress backend is in the sibling `../backend/` directory. Coordinate changes to the WordPress API, plugins, or configuration when a frontend change depends on them.
- Use `app/pages/` for pages, `app/components/` for UI, `app/composables/` for reusable app logic, and `app/assets/css/` for site styles. Dutch translations live in `i18n/locales/nl.json`.
- Use `server/api/` for Nitro endpoints, `server/schemas/` for parsing upstream payloads, and `server/utils/` for server helpers. Put contracts used by both the app and server under `shared/`. The RSS feed lives under `server/routes/`.

## Implementation

- Follow the nearby Vue `<script setup lang="ts">` and kebab-case template conventions. Reuse existing wrappers, components from `@m11g/library`, CSS custom properties, and media queries.
- Prefer arrow functions for new and updated functions. Keep helpers used by only one file in that file without exporting them. Only export helpers used by multiple files. Place shared server helpers in `server/utils/`.
- Use Nuxt auto-imports where available in the file's scope. Keep explicit imports for dependencies outside that scope and use names that avoid collisions with DOM types.
- Avoid TypeScript type assertions (`as Type`). Prefer type inference and narrowing. Use `satisfies` where possible to check compatibility while preserving the inferred type.
- Always use Nuxt aliases for explicit imports of project files. Use `~/` for files under `app/` and `~~/` for paths from the repository root, including `~~/server/schemas/` and `~~/shared/schemas/`. Avoid relative import paths (`./` and `../`).
- Write all visitor-facing app text in Dutch and store it in `i18n/locales/nl.json`, including accessibility labels, form messages, empty states and page metadata. Use flat, descriptive camelCase keys at the JSON root, such as `noActivityFound` and `subscribeToOurNewsletter`. Avoid nested objects and dotted keys.
- Nuxt I18n uses `experimental.typedOptionsAndMessages: 'default'` to generate types from the Dutch locale. Reuse existing keys with `$t()` in templates and `t()` from `useI18n()` in scripts. Use interpolation and pluralization for dynamic text. Keep WordPress content in WordPress.
- For WebMCP forms, keep `tooldescription` and `toolparamdescription` in English and keep `toolname` stable when editing copy.

### Routing and data fetching

- Keep dynamic slugs in the Dutch page routes. In `definePageMeta`, use `validate: route => SlugSchema.safeParse(route.params.slug).success`. Reuse `~~/shared/schemas/SlugSchema` in the corresponding API query schema.
- Let Nuxt infer the response type from the fixed endpoint URL. When passing a query to `useFetch`, use a plain object, for example `query: { slug: route.params.slug }`. Never wrap the query object in `computed()`. Use refs for individual query values that need to stay reactive.
- Always fetch WordPress content through the site's internal `/api/` endpoints in pages, components, composables and server routes, including RSS feeds. Keep upstream requests and payload parsing behind those endpoints. For example, use `$fetch('/api/shows/overview')` in the shows feed. Extend the endpoint and its schema when additional fields are needed.
- For reads, use fixed paths `/api/<post-type>/overview` for lists and `/api/<post-type>/details` for individual records. Use a literal directory name such as `shows`. Pass slugs, taxonomy types, filters and pagination as query parameters, for example `/api/shows/details?slug=example` and `/api/taxonomy/overview?type=authors`. Keep writes on fixed action paths such as `POST /api/comments/add`. Do not use dynamic API route segments.
- Use `upcoming=true` on the shows and activities overview endpoints. For the next show, request `pageSize=1` and handle an empty `items` array.

### API validation and types

- Always validate API query parameters with `await getValidatedQuery(event, querySchema.parse)` and request bodies with `await readValidatedBody(event, bodySchema.parse)`. Do not use `safeParse` for API request validation.
- Always annotate the handler function of every endpoint under `server/api/` with an explicit return type, such as `Promise<ShowList>`. Use `Promise<void>` for endpoints that always return an empty response.
- Define and export API response types in `shared/types/`. For plain arrays, use the shared item type directly in the handler signature, as in `Promise<Activity[]>`. Avoid aliases for plain arrays. Keep named types for structured responses such as paginated lists. If a handler can return either a payload or HTTP 204, include `| undefined` in its return type.
- Compose response types from shared field groups in `shared/types/` when fields have the same meaning and optionality. Reuse `ContentSummary`, `ContentPreview`, `ContentListItem` and `ContentDetail` where applicable. Use `PaginatedList<T>` for responses with `items` and `totalPages`. Keep domain-specific fields in their own types and preserve the exact fields returned by each endpoint.
- Include the shared `PublicationDates` fields on every WordPress detail response. Normalize `date_gmt` and `modified_gmt` with `WordPressDateSchema` to UTC ISO 8601 strings named `publishedAt` and `modifiedAt`. Pass both to `useSeo` on detail pages, including the homepage, for Open Graph and JSON-LD. Use `modifiedAt` for sitemap `lastmod`. Keep performance dates separate.
- Reuse Zod field groups when the input shape, defaults and transformations match. Spread the plain field objects from `server/schemas/ContentFields.ts` and `server/schemas/ShowFields.ts` into response schemas. Keep endpoint-specific transformations local, including title decoding and the choice between full acts and act titles. Preserve missing-value handling and validation paths.
- Keep response schemas readable. Give deeply nested records a descriptive schema name and transform each record where it is parsed. Use the outer transform to assemble the response. Prefer direct field definitions for simple values.
- Always annotate every schema in `server/schemas/` with an explicit `z.ZodType<T>` output type using types exported from `shared/types/`. Match the parsed output, including arrays and optional results, as in `z.ZodType<Page[]>` and `z.ZodType<Post | undefined>`. Let TypeScript infer the return types of `.transform()` callbacks and nested `.map()` callbacks. Do not repeat the schema output type on these callbacks.
- Validate WordPress responses with Zod through `parseData`. A detail schema can return `undefined` for an empty WordPress result. In that case the detail handler throws a 404 and keeps a non-optional success type such as `Promise<Post>`. Preserve existing API URLs, response shapes, and filter behavior when changing internals. Reuse the response schema for OpenAPI when needed.
- Keep WordPress credentials server-side. For password-protected pages, send passwords from the browser in a POST body and let WordPress verify them. Keep passwords out of logs and protected content out of prerendered payloads and shared caches. Use an uncached response with `Cache-Control: no-store` for unlocked content.

## Local checks

- Use pnpm and the checked-in lockfile. Start local development with `pnpm dev`. Set `NUXT_API_URL` to the WordPress base URL with a trailing slash. The local backend is typically `http://wdt.local/`.
- Run `pnpm exec nuxt prepare` if generated Nuxt types are missing or stale. For a scoped type check, run `pnpm exec vue-tsc --noEmit -p .nuxt/tsconfig.app.json`, or use the matching `server`, `shared`, or `node` config for the code touched.
- Run `pnpm exec eslint <changed files>` and Stylelint on changed CSS or Vue styles when applicable. The package lint scripts run with `--fix`, so prefer targeted commands when checking a small change.
- Check the affected page or endpoint when changing routes, data fetching, or caching. Use `pnpm build` for production integration checks when WordPress is reachable. Check `netlify.toml` for the deployment command and publish directory.
- Keep generated files and local credentials out of commits, including `.nuxt/`, `.output/`, `dist/`, and `.env`.
