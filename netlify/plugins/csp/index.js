import { readFileSync } from 'node:fs'
import { authorizeScripts } from './policy.js'

export function onPostBuild({ netlifyConfig }) {
  const values = netlifyConfig.headers.find(rule => rule.for === '/*').values
  const name = 'Content-Security-Policy'
  const hashes = readFileSync('node_modules/.cache/nuxt/csp-hashes', 'utf8').trim().split('\n')
  values[name] = authorizeScripts(values[name], hashes)
}
