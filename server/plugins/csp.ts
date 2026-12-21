import { createHash } from 'node:crypto'
import { appendFileSync } from 'node:fs'
import { authorizeScripts } from '../../netlify/plugins/csp/policy.js'

export default defineNitroPlugin((nitro) => {
  if (import.meta.dev) return

  // Nitro can send its fallback error document without running the Nuxt renderer.
  if (!import.meta.prerender) {
    nitro.hooks.hook('request', (event) => {
      setResponseHeader(event, 'Content-Security-Policy', useRuntimeConfig(event).csp)
    })
  }

  nitro.hooks.hook('render:html', ({ head, bodyAppend }, { event }) => {
    // Only Nuxt builds these sections. Never authorize scripts from rendered WordPress HTML.
    const hashes = new Set<string>()
    for (const chunk of [...head, ...bodyAppend]) {
      for (const [, attributes = '', source] of chunk.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
        if (!source || /\btype="application\/(?:ld\+)?json"/i.test(attributes)) continue
        const digest = createHash('sha256').update(source).digest('base64')
        hashes.add(`'sha256-${digest}'`)
      }
    }

    if (import.meta.prerender) {
      for (const hash of hashes) appendFileSync('node_modules/.cache/nuxt/csp-hashes', hash + '\n')
      return
    }

    const { csp } = useRuntimeConfig(event)
    setResponseHeader(event, 'Content-Security-Policy', hashes.size ? authorizeScripts(csp, hashes) : csp)
  })
})
