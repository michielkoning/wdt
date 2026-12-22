# Pages and components

Start with the Dutch URL. Check `definePageMeta` for the route name and localized path before changing links.

| URL | Page under `app/pages/` |
| --- | --- |
| `/` | [index.vue](../app/pages/index.vue) |
| `/[slug]` | [page.vue](../app/pages/page.vue) |
| `/nieuws` | [PostListView.vue](../app/pages/posts/PostListView.vue) |
| `/nieuws/[slug]` | [PostDetailsView.vue](../app/pages/posts/PostDetailsView.vue) |
| `/voorstellingen` | [ShowListView.vue](../app/pages/shows/ShowListView.vue) |
| `/voorstellingen/[slug]` | [ShowDetailsView.vue](../app/pages/shows/ShowDetailsView.vue) |

The [news](../app/pages/posts.vue) and [productions](../app/pages/shows.vue) parent pages render child views through `<nuxt-page />`. Keep list and detail behavior in the corresponding views. If a URL changes, check [prerendering](delivery.md) too.

## Changing a view

- Trace the view's `useFetch` call to its [Nitro endpoint](api.md). Keep WordPress field mapping on the server.
- Place feature components alongside their peers in [app/components](../app/components/). Use `Shared/` for reusable UI and `Wrappers/` for layout wrappers. Nuxt lists component directories explicitly in [nuxt.config.ts](../nuxt.config.ts). Register new directories there and check for duplicate component names.
- Keep local styles scoped. Check [base.css](../app/assets/css/base.css) for global imports, [custom media](../app/assets/css/media-queries/media-queries.css) for breakpoints and [wordpress.css](../app/assets/css/vendors/wordpress.css) for rendered content.
- For production filters, test changing a filter from page two, clearing it and navigating back. Check that the page resets to one and that results and pagination agree.

## Page error handling

- When a page needs the initial response to render, destructure `data` and `error` from `await useFetch(...)`. Call [`usePageFetchError(error)`](../app/composables/usePageFetchError.ts) immediately afterwards, before reading the data or setting SEO metadata. Pass the ref itself.
- Return HTTP 404 from the detail endpoint when a record is missing. The helper throws a fatal Nuxt error using `error.value.status`, with 500 as the fallback. A successful empty list is a valid result.
- Keep visitor-facing messages in [the Dutch locale](../i18n/locales/nl.json). The [error page](../app/error.vue) uses `error.status` to distinguish 404 from other failures and links home with `<nuxt-link to="/">`. Show diagnostic details only inside `<dev-only>`.
- The helper checks the error once. Handle later filter, pagination and refresh failures where the request runs. Keep failures in optional widgets and form submissions local to the component.
- Check a missing record on direct load and client navigation. Verify the HTTP status on direct load, the Dutch message in both cases and recovery via the homepage link. Also check a 500 response and a successful page load.
