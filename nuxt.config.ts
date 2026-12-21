import { readFileSync, writeFileSync } from 'node:fs'
import { parseTOML } from 'confbox/toml'
import { ofetch } from 'ofetch'

const netlify = parseTOML<{ headers: { for: string, values: Record<string, string> }[] }>(
  readFileSync(new URL('./netlify.toml', import.meta.url), 'utf8'),
)
const csp = netlify.headers.find(rule => rule.for === '/*')?.values['Content-Security-Policy']
if (!csp) throw new Error('Missing Netlify Content-Security-Policy')

const site = {
  title: 'WDT Toneel',
  email: 'info@wdttoneel.nl',
  url: 'https://www.wdttoneel.nl/',
  description: 'Toneelvereniging WDT is de oudste algemene toneelvereniging van Wageningen en werd in 1908 opgericht als Wageningse Dilettanten Toneelvereniging. WDT is een eigenzinnige en kleine amateurvereniging met spelers variërend tussen de 19 en 75 jaar. Samen op een plezierige manier theater van goede kwaliteit maken, staat voorop.',
  language: 'nl',
  foundingDate: '1908',
  siteDescription: 'Voorstellingen, nieuws en informatie over toneelvereniging WDT in Wageningen.',
  logo: {
    src: '/icons/pwa-512.png',
    width: 512,
    height: 512,
    description: 'Logo WDT',
  },
  social: {
    instagram: 'https://www.instagram.com/wdttoneel/',
    facebook: 'https://www.facebook.com/Toneelvereniging-WDT-Wageningen-281724261856217/',
  },
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({

  modules: [
    '@nuxtjs/i18n',
    '@nuxt/eslint',
    '@nuxtjs/stylelint-module',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@vee-validate/nuxt',
    '@vite-pwa/nuxt',
  ],
  components: [
    '~/components/Activities',
    '~/components/Comments',
    '~/components/Home',
    '~/components/Layout',
    '~/components/Posts',
    '~/components/Shows',
    '~/components/Shared',
    '~/components/Wrappers',
  ],
  devtools: {
    enabled: true,
  },
  app: {
    viewTransition: {
      enabled: true,
      // types: ['slide'],
    },
    head: {
      link: [
        { rel: 'icon', href: '/icons/favicon.ico', sizes: '16x16 32x32 48x48' },
        { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png', sizes: '180x180' },
        {
          rel: 'alternate',
          type: 'application/rss+xml',
          title: 'RSS Shows',
          href: `${site.url}feeds/shows.xml`,
        },
      ],
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width,initial-scale=1,viewport-fit=cover',
        },

        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        {
          name: 'apple-mobile-web-app-status-bar-style',
          content: 'black-translucent',
        },
        { name: 'apple-mobile-web-app-title', content: site.title },
        { name: 'theme-color', content: '#ac4747' },
      ],
    },
  },
  css: [
    '~/assets/css/base.css',
  ],
  vue: {
    compilerOptions: {
      isCustomElement: (tag: string) =>
        ['search', 'selectedcontent'].includes(tag),
    },
  },
  router: {
    options: {
      scrollBehaviorType: 'auto',
    },
  },
  appConfig: site,
  runtimeConfig: {
    apiUrl: '',
    csp,
  },
  experimental: {
    viewTransition: true,
    webmcp: true,
  },
  compatibilityDate: '2065-07-15',
  nitro: {

    prerender: {
      crawlLinks: false,
      routes: ['/feeds/shows.xml'],
    },
    devStorage: {
      cache: {
        driver: 'null',
        // driver: 'fs',
        base: './.nuxt/cache',
      },
    },
    storage: {
      cache: {
        // driver: 'fs',
        // base: './.nuxt/cache',
        // driver: 'null',
        driver: 'netlify-blobs',
        name: 'cache',
      },
    },

  },
  vite: {
    optimizeDeps: {
      include: [
        // '@unhead/schema-org/vue',
        '@vee-validate/i18n',
        '@vee-validate/zod',
        'zod',
      ],
    },
  },
  typescript: {
    typeCheck: true,
  },

  postcss: {
    plugins: {
      'postcss-custom-media-generator': {
        xs: 480,
        sm: 640,
        md: 768,
        lg: 1024,
        xlg: 1240,
      },
      'postcss-mixins': {
        mixinsDir: './app/assets/css/mixins/',
      },

      'postcss-preset-env': {
        browsers: 'last 2 versions',
        stage: 4,

        features: {
          'nesting-rules': true,
          'custom-media-queries': true,
          'media-query-ranges': true,
        },
      },
      'autoprefixer': {},
      'cssnano': {
        preset: [
          'default',
          {
            calc: false,
          },
        ],
      },
    },
  },
  telemetry: false,
  hooks: {
    async 'prerender:routes'(ctx: { routes: Set<string> }) {
      writeFileSync('node_modules/.cache/nuxt/csp-hashes', '')
      const defaultRoutes = [
        '/',
        '/nieuws',
        '/voorstellingen',
        '/over-wdt',
        '/geschiedenis',
      ]

      defaultRoutes.forEach((r: string) => {
        ctx.routes.add(r)
      })

      const baseUrl = process.env.NUXT_API_URL
      if (!baseUrl) {
        throw new Error('NUXT_API_URL is required to prerender WordPress routes')
      }

      const fetchPagesByType = async (type: string) => {
        const PAGESIZE = 20
        let hasNextPage = true
        let page = 1

        while (hasNextPage) {
          const apiUrl = `${baseUrl}wp-json/wp/v2/${type}/?_fields[]=link&per_page=${PAGESIZE}&page=${[
            page,
          ]}&status=publish`
          const response = await ofetch
            .raw(apiUrl)
            .catch(error => error.data)
          const totalPages = Number(response.headers.get('X-WP-TotalPages'))

          let suffix = '/'

          if (type === 'posts') {
            suffix = `/nieuws/`
          }

          const routes = response._data.map((r: { link: string }) => r.link.replace(baseUrl, suffix))

          const prerenderedRouters = routes.filter((r: string) => {
            const excludeUrls = [
              '/geschiedenis/2021-2030/',
              '/geschiedenis/1981-2008/',
              '/geschiedenis/1946-1980/',
              '/geschiedenis/1908-1941/',
              '/voorstellingen/vijfmaal-verrassend/de-heldentenor/',
              '/voorstellingen/vijfmaal-verrassend/een-lichte-lunch/',
              '/voorstellingen/vijfmaal-verrassend/puntgaaf/',
              '/voorstellingen/vijfmaal-verrassend/wat-jij-niet-allemaal-weet/',
            ]
            return !excludeUrls.includes(r)
          })

          prerenderedRouters.forEach((r: string) => {
            ctx.routes.add(r)
          })

          if (page >= totalPages) {
            hasNextPage = false
          }

          page = page + 1
        }
      }
      await fetchPagesByType('posts')
      await fetchPagesByType('pages')
      await fetchPagesByType('shows')
    },
  },
  eslint: {
    config: {
      stylistic: true,
    },
  },
  fonts: {
    defaults: {

      subsets: [
        'latin-ext',
        'latin',
      ],
    },
    families: [{
      weights: [400, 700],
      styles: ['normal'],
      name: 'Sora',
      provider: 'google',
      global: true,
    },
    {
      weights: [500],
      styles: ['normal'],
      name: 'Domine',
      provider: 'google',
      global: true,
    },
    ],
  },
  i18n: {
    strategy: 'prefix_except_default',
    customRoutes: 'meta',
    experimental: {
      typedOptionsAndMessages: 'default',
      strictSeo: true,
    },
    defaultLocale: site.language,
    baseUrl: site.url,
    locales: [
      {
        name: 'Nederlands',
        code: site.language,
        language: site.language,
        file: 'nl.json',
      },
    ],
  },
  icon: {
    mode: 'svg',
  },
  pwa: {
    strategies: 'generate-sw',
    generateSW: {
      clientsClaim: true,
      globPatterns: [
        'index.html',
        '_nuxt/**/*.{js,css,woff,woff2,svg,png,webp}',
        '_i18n/**/messages.json',
        'icons/*.{ico,png}',
      ],
      // Nuxt appends a payload glob. A custom transform replaces its homepage
      // rewrite too, so keep / and revision the unhashed build manifest.
      dontCacheBustURLsMatching: /^_nuxt\/(?!builds\/latest\.json$)/,
      manifestTransforms: [
        entries => ({
          manifest: entries
            .filter(entry => !entry.url.endsWith('_payload.json'))
            .map(entry => entry.url === 'index.html' ? { ...entry, url: '/' } : entry),
          warnings: [],
        }),
      ],
      ignoreURLParametersMatching: [/^_b$/, /^utm_/, /^fbclid$/],
      navigateFallback: null,
      runtimeCaching: [
        {
          // Only public payloads and read endpoints may fall back to previously fetched data.
          urlPattern: ({ request, sameOrigin, url }) =>
            sameOrigin && !request.headers.has('authorization')
            && (url.pathname.endsWith('/_payload.json')
              || /^\/api\/(activities|pages?|posts?|shows?|taxonomy|upcomingActivities|upcomingShows?)\/?$/.test(url.pathname)),
          method: 'GET',
          handler: 'NetworkFirst',
          options: {
            cacheName: 'wdt-public-api',
            networkTimeoutSeconds: 5,
            expiration: {
              maxEntries: 100,
              maxAgeSeconds: 24 * 60 * 60,
              purgeOnQuotaError: true,
            },
            plugins: [{
              cacheWillUpdate: async ({ response }) => {
                const policy = response.headers.get('cache-control') || ''
                if (response.status !== 200 || /private|no-store/i.test(policy)) return null
                return response.headers.get('content-type')?.includes('application/json') ? response : null
              },
            }],
          },
        },
        {
          urlPattern: ({ request }) => request.destination === 'image',
          handler: 'StaleWhileRevalidate',
          options: {
            cacheName: 'wdt-wordpress-images',
            // Cross-origin images loaded without CORS have opaque responses.
            cacheableResponse: { statuses: [0, 200] },
            expiration: {
              maxEntries: 100,
              maxAgeSeconds: 30 * 24 * 60 * 60,
              purgeOnQuotaError: true,
            },
          },
        },
        {
          urlPattern: ({ request, sameOrigin, url }) =>
            sameOrigin && request.mode === 'navigate' && !request.headers.has('authorization')
            && !url.pathname.startsWith('/api/'),
          handler: 'NetworkFirst',
          options: {
            cacheName: 'wdt-pages',
            expiration: {
              maxEntries: 100,
              maxAgeSeconds: 24 * 60 * 60,
              purgeOnQuotaError: true,
            },
            plugins: [{
              cacheWillUpdate: async ({ response }) => {
                const policy = response.headers.get('cache-control') || ''
                if (response.status !== 200 || /private|no-store/i.test(policy)) return null
                return response.headers.get('content-type')?.includes('text/html') ? response : null
              },
              handlerDidError: async () => new Response(
                '<!doctype html><html lang="nl"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
                + '<title>Je bent offline | WDT</title><main><h1>Je bent offline</h1>'
                + '<a href="">Opnieuw proberen</a> · <a href="/">Naar de startpagina van WDT</a></main></html>',
                { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
              ),
            }],
          },
        },
      ],
    },
    manifest: {
      background_color: '#18181b',
      theme_color: '#ffea0d',
      categories: ['entertainment'],
      lang: site.language,
      name: 'Toneelvereniging WDT',
      orientation: 'portrait-primary',
      description: site.description,
      short_name: 'WDT',
      icons: [
        { src: '/icons/pwa-192.png', sizes: '192x192', type: 'image/png' },
        { src: site.logo.src, sizes: `${site.logo.width}x${site.logo.height}`, type: 'image/png' },
        { src: '/icons/pwa-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
      screenshots: [
        {
          src: '/screenshots/home-desktop.jpg',
          sizes: '1440x900',
          type: 'image/jpeg',
          form_factor: 'wide',
          label: 'Homepage van WDT Toneel',
        },
        {
          src: '/screenshots/show-desktop.jpg',
          sizes: '1440x900',
          type: 'image/jpeg',
          form_factor: 'wide',
          label: 'Pagina van een voorstelling',
        },
        {
          src: '/screenshots/home-mobile.jpg',
          sizes: '780x1688',
          type: 'image/jpeg',
          form_factor: 'narrow',
          label: 'Homepage van WDT Toneel',
        },
        {
          src: '/screenshots/show-mobile.jpg',
          sizes: '780x1688',
          type: 'image/jpeg',
          form_factor: 'narrow',
          label: 'Pagina van een voorstelling',
        },
      ],
      edge_side_panel: {
        preferred_width: 320,
      },
      dir: 'ltr',
      start_url: '/',
    },
  },
  stylelint: {
    lintOnStart: true,
  },
})
