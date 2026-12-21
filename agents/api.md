# Nitro and WordPress

Reuse the internal API for server-side consumers too. The [shows RSS handler](../server/routes/feeds/shows.xml.ts) calls `$fetch('/api/shows/overview')` and formats the normalized response as XML. If a consumer needs additional data, extend the appropriate endpoint or add one under `server/api/`. Avoid duplicating WordPress queries or schemas in the consumer.

Follow a field from request to consumer before changing its shape. The production list is a useful example.

1. [shows/overview.get.ts](../server/api/shows/overview.get.ts) validates the query. Preserve the default page, scalar and array taxonomy filters, and the zero value used to clear a single selection.
2. [getUrl.ts](../server/utils/getUrl.ts) builds the WordPress request. Check the endpoint's field selection and embedding options when adding data. Keep access to response headers when pagination depends on `X-WP-TotalPages`.
3. [parseData.ts](../server/utils/parseData.ts) applies [ShowsSchema.ts](../server/schemas/ShowsSchema.ts). Normalize WordPress values here. For example, ACF can return `false` for an empty banner or dates field. The list returns an absent banner and an empty dates array in those cases.
4. Check [shared show types](../shared/types/Shows.ts) and consumers. List items contain act titles while detail records contain full acts. Review [ShowSchema.ts](../server/schemas/ShowSchema.ts) separately. Reuse [image schemas](../server/schemas/ImageSchema.ts) for media.
5. Check both the [list view](../app/pages/shows/ShowListView.vue) and the [RSS handler](../server/routes/feeds/shows.xml.ts) when fields they use change. For upcoming shows and activities, use the corresponding overview endpoint with `upcoming=true`. Request `pageSize=1` for the next show and read `items[0]`.

## Publication dates

The [detail types](../shared/types/PublicationDates.ts) use WordPress publication and modification timestamps. Request both GMT fields in each detail endpoint and validate them with [WordPressDateSchema](../server/schemas/WordPressDateSchema.ts). Keep the original local post `date` for existing consumers. An overview may return fewer fields than a detail record.

Verify that [useSeo](../app/composables/useSeo.ts) emits matching `article:published_time` and `article:modified_time` values and a single WebPage with `datePublished` and `dateModified`. Check the initial HTML and client navigation back to a list. For sitemap entries, use the content modification time and avoid substituting the build time.

## Endpoint checks

Test a populated response, an empty result and invalid input. For cached handlers, repeat requests with different query values and check that each returns the right data. See [delivery](delivery.md) for other caches.
