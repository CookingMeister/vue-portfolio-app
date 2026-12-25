import { existsSync } from 'node:fs'

/** Common install locations, newest-first. CHROME_PATH overrides all of them. */
const CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].filter(Boolean)

/** Path to an installed Chrome or Edge. Exits with instructions when there is none. */
export function findBrowser(command) {
  const browser = CANDIDATES.find((path) => existsSync(path))

  if (!browser) {
    console.error(
      'No Chrome or Edge found. Set CHROME_PATH to a Chromium-based browser and re-run:\n' +
        `  CHROME_PATH="/path/to/chrome" ${command}`
    )
    process.exit(1)
  }

  return browser
}
