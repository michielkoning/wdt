import { defineNuxtModule } from 'nuxt/kit'

const defaultRoutes = [
  '/',
  '/nieuws',
  '/voorstellingen',
  '/over-wdt',
  '/geschiedenis',
]

const excludedRoutes = new Set([
  '/geschiedenis/2021-2030/',
  '/geschiedenis/1981-2008/',
  '/geschiedenis/1946-1980/',
  '/geschiedenis/1908-1941/',
  '/voorstellingen/vijfmaal-verrassend/de-heldentenor/',
  '/voorstellingen/vijfmaal-verrassend/een-lichte-lunch/',
  '/voorstellingen/vijfmaal-verrassend/puntgaaf/',
  '/voorstellingen/vijfmaal-verrassend/wat-jij-niet-allemaal-weet/',
])

export default defineNuxtModule({
  meta: { name: 'prerender' },
  setup: (_, nuxt) => {
    nuxt.hook('prerender:routes', async ({ routes }) => {
      const baseUrl = process.env.NUXT_API_URL
      if (!baseUrl) {
        throw new Error('NUXT_API_URL is required to prerender WordPress routes')
      }

      for (const route of defaultRoutes) {
        routes.add(route)
      }
      const types = ['posts', 'pages', 'shows']

      for (const type of types) {
        let totalPages = 1
        for (let page = 1; page <= totalPages; page++) {
          const response = await fetch(`${baseUrl}wp-json/wp/v2/${type}/?_fields[]=link&per_page=20&page=${page}&status=publish`)
          if (!response.ok) {
            throw new Error(`Failed to fetch WordPress ${type} page ${page} (HTTP ${response.status})`)
          }

          totalPages = Number(response.headers.get('X-WP-TotalPages'))
          const data = await response.json()
          const items: { link: string }[] = data
          for (const { link } of items) {
            const { pathname } = new URL(link, baseUrl)
            const route = type === 'posts' ? `/nieuws${pathname}` : pathname
            if (!excludedRoutes.has(route)) {
              routes.add(route)
            }
          }
        }
      }
    })
  },
})
