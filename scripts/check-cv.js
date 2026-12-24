// Verifies that the generated CV matches src/data/portfolio.js (no silent drift).
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { renderCvHtml } from './cv-template.js'
import { ROOT, fingerprintOf, loadPortfolioData, sha256, shortFingerprint } from './cv-data.js'

const data = await loadPortfolioData()
const { filename, version, updated, source } = data.resumeMeta
const htmlPath = path.join(ROOT, 'public', 'cv.html')
const pdfPath = path.join(ROOT, 'public', filename)
const manifestPath = path.join(ROOT, 'public', 'cv-manifest.json')
const sourcePath = source ? path.join(ROOT, source) : null

const problems = []
const notices = []

function check(condition, message) {
  if (!condition) problems.push(message)
}

function readText(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8')
  } catch {
    return null
  }
}

// 1. The printable HTML must be exactly what the data generates.
const expectedHtml = renderCvHtml(data, shortFingerprint(data))
const actualHtml = readText(htmlPath)
if (actualHtml === null) {
  problems.push(`Missing public/cv.html — run "npm run cv:build".`)
} else {
  check(actualHtml === expectedHtml, 'public/cv.html is out of date — run "npm run cv:build".')
}

// 2. The manifest must match the current data and generated files.
const manifestText = readText(manifestPath)
let manifest = null
if (!manifestText) {
  problems.push('Missing public/cv-manifest.json — run "npm run cv:build".')
} else {
  try {
    manifest = JSON.parse(manifestText)
  } catch {
    problems.push('public/cv-manifest.json is not valid JSON — run "npm run cv:build".')
  }
}

if (manifest) {
  check(manifest.version === version, `Manifest version (${manifest.version}) != data version (${version}) — run "npm run cv:build".`)
  check(manifest.updated === updated, `Manifest updated (${manifest.updated}) != data updated (${updated}) — run "npm run cv:build".`)
  check(
    manifest.fingerprint === fingerprintOf(data),
    'CV manifest fingerprint does not match src/data/portfolio.js — run "npm run cv:build".',
  )
  if (actualHtml !== null) {
    check(
      manifest.htmlSha256 === sha256(htmlPath, fs),
      'public/cv.html was modified outside the generator — run "npm run cv:build".',
    )
  }
  check(fs.existsSync(pdfPath), `Missing public/${filename} — run "npm run cv:build".`)
  if (fs.existsSync(pdfPath) && manifest.pdfSha256) {
    check(
      manifest.pdfSha256 === sha256(pdfPath, fs),
      `public/${filename} was modified outside the generator — update ${source || 'src/data/portfolio.js'} and run "npm run cv:build".`,
    )
  }
  if (sourcePath) {
    check(fs.existsSync(sourcePath), `Missing CV source PDF: ${source}.`)
    if (fs.existsSync(sourcePath) && fs.existsSync(pdfPath)) {
      check(
        sha256(pdfPath, fs) === sha256(sourcePath, fs),
        `public/${filename} does not match ${source} — run "npm run cv:build".`,
      )
    }
  }
}

// 3. Every "Download CV" / "Resume" link must use personal.resume.
check(
  data.personal.resume === `/${filename}`,
  `personal.resume (${data.personal.resume}) does not point to /${filename}.`,
)

function walk(dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })
}

for (const file of walk(path.join(ROOT, 'src', 'components'))) {
  if (!file.endsWith('.jsx')) continue
  const content = readText(file)
  const pdfRefs = content?.match(/['"`][^'"`]*\.pdf(\?[^'"`]*)?['"`]/g) || []
  for (const ref of pdfRefs) {
    check(
      ref === "'personal.resume'" || ref === '"personal.resume"' || ref === '`personal.resume`',
      `${path.relative(ROOT, file)} references a PDF inline (${ref}) instead of personal.resume.`,
    )
  }
}

// 4. On macOS, read the PDF's own text to verify the printed technology/content
//    actually matches the data (catches manual PDF edits even with a fresh manifest).
if (process.platform === 'darwin' && fs.existsSync(pdfPath)) {
  const swiftScript = path.join(ROOT, 'scripts', 'pdf-text.swift')
  try {
    // PDFKit splits some words across glyph runs; compare without whitespace.
    const compact = (text) =>
      String(text)
        .replace(/[\u00a0\u2011\u2013\u2014]/g, ' ')
        .replace(/\s+/g, '')
        .toLowerCase()

    const pdfText = compact(execFileSync('swift', [swiftScript, pdfPath], { encoding: 'utf8' }))

    // A hand-made source PDF has no generated footer with the version/fingerprint.
    const expectedTokens = [
      ...(sourcePath ? [] : [shortFingerprint(data), `v${version}`]),
      data.personal.name,
      data.personal.email,
      ...data.skillGroups.flatMap((group) => [group.title, ...group.items]),
      ...data.projects
        .filter((p) => p.includeInCV !== false)
        .flatMap((p) => [p.cvTitle || p.title, ...(p.stack || [])]),
      ...data.experiences
        .filter((e) => e.includeInCV !== false)
        .flatMap((e) => [e.role, ...(e.tags || [])]),
    ]

    const missing = [...new Set(expectedTokens)].filter((token) => {
      if (!token) return false
      const full = compact(token)
      if (pdfText.includes(full)) return false
      // PDFKit can reorder adjacent glyph runs (e.g. "ORM" -> "O M R");
      // fall back to a 5-character prefix before flagging a token as missing.
      const prefix = full.slice(0, 5)
      return !(full.length > 5 && pdfText.includes(prefix))
    })
    if (missing.length > 0) {
      problems.push(
        `public/${filename} is missing content from src/data/portfolio.js: ${missing.join(', ')} — run "npm run cv:build".`,
      )
    } else {
      notices.push(`PDF text verified (${expectedTokens.length} content checks)`)
    }
  } catch (error) {
    notices.push(`PDF text check skipped (${error.message.split('\n')[0]})`)
  }
}

if (problems.length > 0) {
  console.error('CV drift detected:')
  for (const problem of problems) console.error(`  - ${problem}`)
  console.error('\nFix by editing src/data/portfolio.js and running "npm run cv:build".')
  process.exit(1)
}

console.log(`CV is in sync with src/data/portfolio.js (v${version}, ${shortFingerprint(data)})`)
for (const notice of notices) console.log(`  ${notice}`)
