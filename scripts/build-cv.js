// Regenerates public/cv.html and public/Hong_Dyhengmesa_CV.pdf from src/data/portfolio.js.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { renderCvHtml } from './cv-template.js'
import { ROOT, findChrome, fingerprintOf, loadPortfolioData, sha256, shortFingerprint } from './cv-data.js'

const htmlOnly = process.argv.includes('--html-only')

const data = await loadPortfolioData()
const { filename, version, updated } = data.resumeMeta
const htmlPath = path.join(ROOT, 'public', 'cv.html')
const pdfPath = path.join(ROOT, 'public', filename)
const manifestPath = path.join(ROOT, 'public', 'cv-manifest.json')

const html = renderCvHtml(data, shortFingerprint(data))
fs.mkdirSync(path.dirname(htmlPath), { recursive: true })
fs.writeFileSync(htmlPath, html, 'utf8')
console.log(`Wrote ${path.relative(ROOT, htmlPath)}`)

if (!htmlOnly) {
  const chrome = findChrome(fs)
  if (!chrome) {
    console.error(
      'Chrome/Chromium not found. Set CHROME_PATH or run "npm run cv:html" and print public/cv.html to PDF.',
    )
    process.exit(1)
  }

  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--no-pdf-header-footer',
      `--print-to-pdf=${pdfPath}`,
      pathToFileURL(htmlPath).href,
    ],
    { stdio: 'pipe' },
  )
  console.log(`Wrote ${path.relative(ROOT, pdfPath)}`)
}

const manifest = {
  version,
  updated,
  fingerprint: fingerprintOf(data),
  htmlSha256: sha256(htmlPath, fs),
  pdfSha256: htmlOnly ? null : sha256(pdfPath, fs),
  generatedAt: new Date().toISOString(),
  generator: 'scripts/build-cv.js',
}
fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')
console.log(`Wrote ${path.relative(ROOT, manifestPath)} (v${version}, ${shortFingerprint(data)})`)
