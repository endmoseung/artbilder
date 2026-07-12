import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const artifactDir = resolve('.qa-artifacts')
const distRoot = resolve('dist')

function contentType(filePath) {
  const extension = extname(filePath)
  if (extension === '.html') return 'text/html; charset=utf-8'
  if (extension === '.js') return 'text/javascript; charset=utf-8'
  if (extension === '.css') return 'text/css; charset=utf-8'
  if (extension === '.woff2') return 'font/woff2'
  if (extension === '.svg') return 'image/svg+xml'
  if (extension === '.png') return 'image/png'
  if (extension === '.jpg' || extension === '.jpeg') return 'image/jpeg'
  return 'application/octet-stream'
}

function serveDist() {
  const server = createServer((request, response) => {
    const requestUrl = new URL(request.url ?? '/', 'http://127.0.0.1')
    const pathname = decodeURIComponent(requestUrl.pathname)
    const isStaticAsset = ['/assets/', '/fonts/', '/models/'].some((prefix) => pathname.startsWith(prefix))
    const assetPath = isStaticAsset ? resolve(distRoot, `.${pathname}`) : resolve(distRoot, 'index.html')

    if (!assetPath.startsWith(distRoot) || !existsSync(assetPath) || !statSync(assetPath).isFile()) {
      response.writeHead(404)
      response.end('Not found')
      return
    }

    response.writeHead(200, { 'content-type': contentType(assetPath) })
    createReadStream(assetPath).pipe(response)
  })

  return new Promise((resolveServer, rejectServer) => {
    server.once('error', rejectServer)
    server.listen(0, '127.0.0.1', () => {
      const address = server.address()
      if (address === null || typeof address === 'string') {
        rejectServer(new Error('Unable to determine QA server port'))
        return
      }
      resolveServer({ server, url: `http://127.0.0.1:${address.port}` })
    })
  })
}

function prepareFileTarget() {
  const distIndexPath = resolve(distRoot, 'index.html')
  const qaIndexPath = resolve(distRoot, 'qa-index.html')
  const indexHtml = readFileSync(distIndexPath, 'utf8')
    .replaceAll('href="/assets/', 'href="./assets/')
    .replaceAll('src="/assets/', 'src="./assets/')

  writeFileSync(qaIndexPath, indexHtml)
  return pathToFileURL(qaIndexPath).href
}

async function createQaTarget() {
  const configuredUrl = process.env.QA_URL?.replace(/\/$/, '')
  if (configuredUrl) {
    return {
      close: () => Promise.resolve(),
      mode: 'remote',
      routeUrl: (route) => `${configuredUrl}/${route}`,
      url: configuredUrl,
    }
  }

  try {
    const served = await serveDist()
    return {
      close: () => new Promise((resolveClose) => served.server.close(resolveClose)),
      mode: 'server',
      routeUrl: (route) => `${served.url}/${route}`,
      url: served.url,
    }
  } catch (error) {
    const fileUrl = prepareFileTarget()
    return {
      close: () => Promise.resolve(),
      mode: `file fallback after ${firstErrorLine(error)}`,
      routeUrl: (route) => `${fileUrl}?route=${route}`,
      url: fileUrl,
    }
  }
}

function firstErrorLine(error) {
  const message = error instanceof Error ? error.message : String(error)
  return message.split('\n')[0]
}

async function launchBrowser() {
  let chromeLaunchError = null
  try {
    return await chromium.launch({ channel: 'chrome', headless: true })
  } catch (error) {
    chromeLaunchError = error
  }

  try {
    return await chromium.launch({ headless: true })
  } catch (error) {
    throw new Error(`Unable to launch Playwright browser. Chrome: ${firstErrorLine(chromeLaunchError)}. Chromium: ${firstErrorLine(error)}`)
  }
}

function attachErrorCapture(page, messages) {
  page.on('console', (message) => messages.push(`${message.type()}: ${message.text()}`))
  page.on('pageerror', (error) => messages.push(`pageerror: ${error.message}`))
}

async function collectMetrics(page) {
  return page.evaluate(() => ({
    bodyScrollWidth: document.body.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    heading: document.querySelector('h1')?.textContent ?? '',
    scrollWidth: document.documentElement.scrollWidth,
    title: document.title,
  }))
}

async function countBrokenLookPhotos(page) {
  return page
    .locator('.look-photo__image')
    .evaluateAll((images) => images.filter((image) => image instanceof HTMLImageElement && image.naturalWidth === 0).length)
}

function assertNoOverflow(metrics, label) {
  const scrollWidth = Math.max(metrics.scrollWidth, metrics.bodyScrollWidth)
  if (scrollWidth > metrics.clientWidth) {
    throw new Error(`${label} horizontal overflow: scrollWidth ${scrollWidth}, clientWidth ${metrics.clientWidth}`)
  }
}

async function testMobile(browser, baseUrl) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 })
  const page = await context.newPage()
  const messages = []
  attachErrorCapture(page, messages)

  await page.goto(baseUrl, { waitUntil: 'networkidle' })
  await page.evaluate(() => window.localStorage.clear())
  await page.reload({ waitUntil: 'networkidle' })
  await page.getByTestId('mobile-option-weekend').click()
  await page.getByTestId('mobile-next').click()
  await page.getByTestId('mobile-option-softVolume').click()
  await page.getByTestId('mobile-next').click()
  await page.getByTestId('mobile-option-rain').click()
  await page.getByTestId('mobile-next').click()
  await page.getByTestId('mobile-rationale-toggle').click()
  await page.getByTestId('mobile-favorite').click()

  const storedAfterClick = await page.evaluate(() => ({
    condition: window.localStorage.getItem('artbilder.mobile.profile.condition'),
    favorite: window.localStorage.getItem('artbilder.mobile.favorite'),
    silhouette: window.localStorage.getItem('artbilder.mobile.profile.silhouette'),
    situation: window.localStorage.getItem('artbilder.mobile.profile.situation'),
  }))

  await page.reload({ waitUntil: 'networkidle' })
  const persistedSituation = await page.getByTestId('mobile-option-weekend').getAttribute('aria-pressed')
  await page.getByTestId('mobile-next').click()
  const persistedSilhouette = await page.getByTestId('mobile-option-softVolume').getAttribute('aria-pressed')
  await page.getByTestId('mobile-next').click()
  const persistedCondition = await page.getByTestId('mobile-option-rain').getAttribute('aria-pressed')
  await page.getByTestId('mobile-next').click()

  const favoriteLabel = await page.getByTestId('mobile-favorite').textContent()
  const photoCount = await page.locator('.look-photo__image').count()
  const brokenPhotoCount = await countBrokenLookPhotos(page)
  const metrics = await collectMetrics(page)
  await page.screenshot({ path: resolve(artifactDir, 'artbilder-mobile.png'), fullPage: true })
  await context.close()

  assertNoOverflow(metrics, 'mobile')
  if (photoCount < 1) throw new Error('Mobile result did not render a stock photo look')
  if (brokenPhotoCount > 0) throw new Error(`Mobile stock photo failed to load: ${brokenPhotoCount}`)
  if (persistedSituation !== 'true' || persistedSilhouette !== 'true' || persistedCondition !== 'true') {
    throw new Error(`Mobile profile did not persist after reload: ${JSON.stringify({ persistedCondition, persistedSilhouette, persistedSituation })}`)
  }
  if (favoriteLabel !== '✓ 즐겨찾기에 저장됨') throw new Error(`Mobile favorite did not persist after reload: ${favoriteLabel}`)
  if (messages.length > 0) throw new Error(`Mobile console/page errors detected: ${JSON.stringify(messages)}`)

  return { metrics, persistedCondition, persistedSilhouette, persistedSituation, storedAfterClick }
}

async function testDesktop(browser, baseUrl) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 })
  const page = await context.newPage()
  const messages = []
  attachErrorCapture(page, messages)

  await page.goto(baseUrl, { waitUntil: 'networkidle' })
  await page.evaluate(() => window.localStorage.clear())
  await page.reload({ waitUntil: 'networkidle' })
  await page.getByTestId('desktop-height-150s').click()
  await page.getByTestId('desktop-shoulder-soft').click()
  await page.getByTestId('desktop-proportion-balanced').click()
  await page.getByTestId('desktop-fit-relaxed').click()
  await page.getByTestId('desktop-situation-evening').click()
  await page.getByTestId('desktop-look-office').click()
  await page.getByTestId('desktop-favorite').click()

  const storedAfterClick = await page.evaluate(() => ({
    activeLook: window.localStorage.getItem('artbilder.desktop.activeLook'),
    favorite: window.localStorage.getItem('artbilder.desktop.favorite'),
    fit: window.localStorage.getItem('artbilder.desktop.profile.fit'),
    height: window.localStorage.getItem('artbilder.desktop.profile.height'),
    proportion: window.localStorage.getItem('artbilder.desktop.profile.proportion'),
    shoulder: window.localStorage.getItem('artbilder.desktop.profile.shoulder'),
    situation: window.localStorage.getItem('artbilder.desktop.profile.situation'),
  }))

  await page.reload({ waitUntil: 'networkidle' })
  const activeLookPressed = await page.getByTestId('desktop-look-office').getAttribute('aria-pressed')
  const heightPressed = await page.getByTestId('desktop-height-150s').getAttribute('aria-pressed')
  const favoriteLabel = await page.getByTestId('desktop-favorite').textContent()
  const runwayCount = await page.locator('.runway-look').count()
  const photoCount = await page.locator('.look-photo__image').count()
  const brokenPhotoCount = await countBrokenLookPhotos(page)
  const metrics = await collectMetrics(page)
  await page.screenshot({ path: resolve(artifactDir, 'artbilder-desktop.png'), fullPage: true })
  await context.close()

  assertNoOverflow(metrics, 'desktop')
  if (runwayCount !== 3) throw new Error(`Desktop must show exactly 3 runway looks, found ${runwayCount}`)
  if (photoCount < 3) throw new Error(`Desktop stock photo count too low: ${photoCount}`)
  if (brokenPhotoCount > 0) throw new Error(`Desktop stock photo failed to load: ${brokenPhotoCount}`)
  if (activeLookPressed !== 'true' || heightPressed !== 'true') {
    throw new Error(`Desktop profile/look did not persist after reload: ${JSON.stringify({ activeLookPressed, heightPressed })}`)
  }
  if (favoriteLabel !== '✓ 즐겨찾기에 저장됨') throw new Error(`Desktop favorite did not persist after reload: ${favoriteLabel}`)
  if (messages.length > 0) throw new Error(`Desktop console/page errors detected: ${JSON.stringify(messages)}`)

  return { activeLookPressed, heightPressed, metrics, runwayCount, storedAfterClick }
}

mkdirSync(artifactDir, { recursive: true })

const qaTarget = await createQaTarget()
const browser = await launchBrowser()

try {
  const mobile = await testMobile(browser, qaTarget.routeUrl('mobile'))
  const desktop = await testDesktop(browser, qaTarget.routeUrl('desktop'))
  console.log(
    JSON.stringify(
      {
        desktop,
        mobile,
        screenshots: ['.qa-artifacts/artbilder-mobile.png', '.qa-artifacts/artbilder-desktop.png'],
        targetMode: qaTarget.mode,
        targetUrl: qaTarget.url,
      },
      null,
      2,
    ),
  )
} finally {
  await browser.close()
  await qaTarget.close()
}
