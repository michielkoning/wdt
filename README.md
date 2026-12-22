# WDT Toneel

This repository contains the [WDT Toneel website](https://www.wdttoneel.nl/) for an amateur theatre association in Wageningen, founded in 1908. The Dutch-language site publishes upcoming performances, ticket links, news, and the association’s history. Visitors can search the production archive and filter it by director or author.

## How it works

The site uses Nuxt, Vue, and TypeScript. WordPress supplies the content through its REST API, including a custom `shows` post type and Advanced Custom Fields (ACF) for production details. Nitro server routes fetch and validate that content with Zod before returning it to the frontend.

- `app/` contains the pages and UI components.
- `server/api/` contains the API routes used by the site.
- `server/schemas/` and `shared/schemas/` contain the WordPress payload and API response schemas.
- `server/routes/` contains the show feed and the JSON Schema document used by the OpenAPI spec.

## CSS build warnings

Nuxt 4.7.1 sets Vite’s deprecated `css.devSourcemap` option for the client and server. The `nuxt-css-sourcemap` Vite plugin maps it to `dev.sourcemap.css`. Remove the plugin when the Nuxt builder stops setting the old option.

Lightning CSS warns about `:target-current` in the carousel markers and scroll navigation from `@m11g/library` 0.0.45. The selectors remain in the built CSS so supporting browsers can highlight the current item. After upgrading the library or minifier, run `pnpm build` and check gallery navigation and the history page before retiring this note.

## Local development

Use pnpm and a Node.js release supported by the installed version of Nuxt.

```bash
pnpm install
```

Create a local `.env` file with the base URL of a WordPress instance configured for WDT. Include the trailing slash. The app appends the REST API path itself.

```dotenv
NUXT_API_URL=https://wordpress.example.com/
```

Rename `NUXT_PUBLIC_API_URL` to `NUXT_API_URL` in your local `.env`. On Netlify, set the new name for both builds and functions in each deploy context before deploying this change. Keep the old variable until deployments using it have been retired. The URL is read during prerendering and by Nitro at runtime.

```bash
pnpm dev
```

Open [localhost:3000](http://localhost:3000).

To test Netlify features locally, install the Netlify CLI and run `pnpm dev:netlify` instead of `pnpm dev`. Open the URL printed by `netlify dev`.

The development OpenAPI spec is available at `/_openapi.json`. Use `GET /api/shows/overview` for the paginated production archive and `GET /api/shows/details?slug={slug}` for a single production. The site also serves an RSS feed at `/feeds/shows.xml`.

## Build and deployment

- `pnpm typecheck` checks TypeScript.
- `pnpm lint` runs ESLint and Stylelint with automatic fixes.
- `pnpm build` creates the production site, including prerendered pages and Nitro server routes. Use `pnpm preview` to test the build locally.
- Netlify runs `pnpm build` and publishes `dist` as configured in [netlify.toml](netlify.toml). The build needs access to WordPress using the base URL described under [Local development](#local-development).
- Use `pnpm generate` only for a static export. It does not include a running Nitro server, so features such as archive searches and comment submission need a separately hosted API.
