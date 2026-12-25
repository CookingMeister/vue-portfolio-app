/**
 * Renders social/preview.html to public/img/social-preview.png, the 1200x630 image
 * shown when a link to the site is shared. Like the resume, it is a build output:
 * edit the HTML and re-run `npm run social`.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { findBrowser } from './find-browser.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = join(root, 'social', 'preview.html')
const output = join(root, 'public', 'img', 'social-preview.png')
const browser = findBrowser('npm run social')

// A throwaway profile, so this works while a normal browser window is open.
const profile = mkdtempSync(join(tmpdir(), 'social-preview-'))

try {
  execFileSync(
    browser,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--window-size=1200,630',
      // Lets the page load its fonts and photo from disk.
      '--allow-file-access-from-files',
      '--virtual-time-budget=3000',
      `--user-data-dir=${profile}`,
      `--screenshot=${output}`,
      pathToFileURL(source).href
    ],
    { stdio: 'inherit' }
  )
} finally {
  rmSync(profile, { recursive: true, force: true })
}

if (!existsSync(output)) {
  console.error('Chrome exited without writing the image.')
  process.exit(1)
}

const kb = (statSync(output).size / 1024).toFixed(1)
console.log(`public/img/social-preview.png written (${kb} kB)`)
