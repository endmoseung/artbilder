import { chromium } from 'playwright'

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 })
const messages = []
const targetUrl = process.env.QA_URL ?? 'http://127.0.0.1:5177/'
page.on('console', (msg) => messages.push(`${msg.type()}: ${msg.text()}`))
page.on('pageerror', (error) => messages.push(`pageerror: ${error.message}`))
await page.goto(targetUrl, { waitUntil: 'networkidle' })
await page.screenshot({ path: 'artbilder-desktop.png', fullPage: true })
const desktopMetrics = await page.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
  title: document.title,
  hero: document.querySelector('h1')?.textContent,
}))
await page.setViewportSize({ width: 390, height: 1000 })
await page.goto(targetUrl, { waitUntil: 'networkidle' })
await page.screenshot({ path: 'artbilder-mobile.png', fullPage: true })
const mobileMetrics = await page.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
}))
await browser.close()
console.log(JSON.stringify({ desktopMetrics, mobileMetrics, messages }, null, 2))
