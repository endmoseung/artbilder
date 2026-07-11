import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const artifactDir = resolve('.qa-artifacts')

function prepareFileTarget() {
  const distIndexPath = resolve('dist/index.html')
  const qaIndexPath = resolve('dist/qa-index.html')
  const indexHtml = readFileSync(distIndexPath, 'utf8')
    .replaceAll('href="/assets/', 'href="./assets/')
    .replaceAll('src="/assets/', 'src="./assets/')

  writeFileSync(qaIndexPath, indexHtml)
  return pathToFileURL(qaIndexPath).href
}

async function waitForImages(page) {
  await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete), null, {
    timeout: 20000,
  })

  return page.evaluate(() =>
    Array.from(document.images).map((image) => ({
      alt: image.alt,
      naturalHeight: image.naturalHeight,
      naturalWidth: image.naturalWidth,
    })),
  )
}

async function collectMetrics(page) {
  return page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    heading: document.querySelector('h1')?.textContent ?? '',
    scrollWidth: document.documentElement.scrollWidth,
    title: document.title,
  }))
}

function assertNoOverflow(metrics, label) {
  if (metrics.scrollWidth > metrics.clientWidth) {
    throw new Error(`${label} horizontal overflow: scrollWidth ${metrics.scrollWidth}, clientWidth ${metrics.clientWidth}`)
  }
}

function assertImagesLoaded(images) {
  const brokenImages = images.filter((image) => image.naturalWidth === 0 || image.naturalHeight === 0)

  if (brokenImages.length > 0) {
    throw new Error(`Reference image load failure: ${JSON.stringify(brokenImages)}`)
  }
}

async function launchBrowser() {
  let chromeLaunchError = null

  function firstErrorLine(error) {
    const message = error instanceof Error ? error.message : String(error)
    return message.split('\n')[0]
  }

  try {
    return await chromium.launch({ channel: 'chrome', headless: true })
  } catch (error) {
    chromeLaunchError = error
  }

  try {
    return await chromium.launch({ headless: true })
  } catch (error) {
    throw new Error(
      `Unable to launch Playwright browser. Chrome: ${firstErrorLine(chromeLaunchError)}. Chromium: ${firstErrorLine(error)}`,
    )
  }
}

const browser = await launchBrowser()
mkdirSync(artifactDir, { recursive: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 })
const messages = []
const targetUrl = process.env.QA_URL ?? prepareFileTarget()

page.on('console', (message) => messages.push(`${message.type()}: ${message.text()}`))
page.on('pageerror', (error) => messages.push(`pageerror: ${error.message}`))

await page.goto(targetUrl, { waitUntil: 'networkidle' })
await page.getByTestId('height-compact').click()
await page.getByTestId('shoulder-defined').click()
await page.getByTestId('proportion-longTorso').click()
await page.getByTestId('fit-relaxed').click()
await page.getByTestId('situation-date').click()
await page.getByTestId('weather-warm').click()
await page.getByTestId('vibe-soft').click()

const selectedTitle = await page.getByTestId('best-title').textContent()
await page.getByTestId('favorite-button').click()
const storedAfterClick = await page.evaluate(() => ({
  favorite: window.localStorage.getItem('artbilder.favoriteLook.v1'),
  profile: window.localStorage.getItem('artbilder.bodyProfile.v1'),
}))

await page.reload({ waitUntil: 'networkidle' })
const persistedState = {
  favoriteButton: await page.getByTestId('favorite-button').textContent(),
  heightPressed: await page.getByTestId('height-compact').getAttribute('aria-pressed'),
  profileStatus: await page.getByTestId('profile-status').textContent(),
}

const desktopImages = await waitForImages(page)
const desktopMetrics = await collectMetrics(page)
const desktopAlternativeCount = await page.locator('.outfit-tile').count()
await page.screenshot({ path: resolve(artifactDir, 'artbilder-desktop.png'), fullPage: true })

await page.setViewportSize({ width: 390, height: 1000 })
await page.reload({ waitUntil: 'networkidle' })
const mobileImages = await waitForImages(page)
const mobileMetrics = await collectMetrics(page)
await page.screenshot({ path: resolve(artifactDir, 'artbilder-mobile.png'), fullPage: true })

await browser.close()

assertNoOverflow(desktopMetrics, 'desktop')
assertNoOverflow(mobileMetrics, 'mobile')
assertImagesLoaded(desktopImages)
assertImagesLoaded(mobileImages)

if (desktopAlternativeCount !== 3) {
  throw new Error(`Expected 3 alternative look cards, found ${desktopAlternativeCount}`)
}

if (persistedState.heightPressed !== 'true') {
  throw new Error(`Expected persisted height profile after reload, got ${persistedState.heightPressed}`)
}

if (persistedState.favoriteButton !== '즐겨찾기 저장됨') {
  throw new Error(`Expected persisted favorite label, got ${persistedState.favoriteButton}`)
}

if (messages.length > 0) {
  throw new Error(`Console/page errors detected: ${JSON.stringify(messages)}`)
}

console.log(
  JSON.stringify(
    {
      desktopMetrics,
      mobileMetrics,
      persistedState,
      screenshots: ['.qa-artifacts/artbilder-desktop.png', '.qa-artifacts/artbilder-mobile.png'],
      selectedTitle,
      storedAfterClick,
      targetUrl,
    },
    null,
    2,
  ),
)
