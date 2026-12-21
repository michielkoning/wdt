/**
 * @param {string} policy
 * @param {Iterable<string>} hashes
 */
export function authorizeScripts(policy, hashes) {
  const sources = [...new Set(hashes)]
  if (!sources.length || !sources.every(hash => /^'sha256-[A-Za-z0-9+/]{43}='$/.test(hash))) {
    throw new Error('Missing or invalid Nuxt script hashes')
  }
  if (!policy.includes('script-src \'self\';')) throw new Error('Unexpected script-src baseline')
  return policy.replace('script-src \'self\';', `script-src 'self' ${sources.join(' ')};`)
}
