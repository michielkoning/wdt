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
