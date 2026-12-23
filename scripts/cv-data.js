import { createHash } from 'node:crypto'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

export async function loadPortfolioData() {
  const mod = await import(new URL('../src/data/portfolio.js', import.meta.url))
  return {
    personal: mod.personal,
    resumeMeta: mod.resumeMeta,
    skillGroups: mod.skillGroups,
    experiences: mod.experiences,
    projects: mod.projects,
    education: mod.education,
    languages: mod.languages,
  }
}

// Ignore local asset URLs so the fingerprint only tracks CV content.
function withoutAssets({ image, logos, ...rest }) {
  return rest
}

export function fingerprintOf(data) {
  const content = {
    resumeMeta: data.resumeMeta,
    personal: data.personal,
    skillGroups: data.skillGroups,
    experiences: (data.experiences || []).map(withoutAssets),
    projects: (data.projects || []).map(withoutAssets),
    education: (data.education || []).map(withoutAssets),
    languages: data.languages,
  }
  return createHash('sha256').update(JSON.stringify(content)).digest('hex')
}

export function shortFingerprint(data) {
  return `cv-${fingerprintOf(data).slice(0, 8)}`
}

export function sha256(filePath, fs) {
  return createHash('sha256').update(fs.readFileSync(filePath)).digest('hex')
}

export function findChrome(fs) {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean)
  return candidates.find((candidate) => fs.existsSync(candidate)) || null
}
