import { chromium } from 'playwright'
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve('ui-references/artbilder-rebuild-2026-07-11')
const groups = {
  mobile: {
    viewport: { width: 390, height: 844 },
    targets: [
      ['stitchfix', 'https://www.stitchfix.com/women/quiz'],
      ['dailylook', 'https://www.dailylook.com/style-quiz'],
      ['warby-parker', 'https://www.warbyparker.com/quiz'],
      ['prose', 'https://prose.com/consultation'],
      ['function-beauty', 'https://www.functionofbeauty.com/pages/quiz'],
      ['jones-road', 'https://www.jonesroadbeauty.com/pages/find-my-shade'],
      ['thirdlove', 'https://www.thirdlove.com/pages/fitting-room'],
      ['wantable', 'https://www.wantable.com/style-edit/'],
      ['musinsa-snap', 'https://www.musinsa.com/snap/main'],
      ['uniqlo-styling', 'https://www.uniqlo.com/us/en/special-feature/stylingbook'],
      ['lookbook', 'https://lookbook.nu/'],
      ['29cm', 'https://www.29cm.co.kr/home'],
      ['asos', 'https://www.asos.com/women/new-in/cat/?cid=27108'],
      ['farfetch', 'https://www.farfetch.com/shopping/women/items.aspx'],
      ['vogue-runway', 'https://www.vogue.com/fashion-shows'],
      ['net-a-porter', 'https://www.net-a-porter.com/en-us/shop/clothing'],
      ['cos-women', 'https://www.cos.com/en_usd/women.html'],
      ['arket-women', 'https://www.arket.com/en_usd/women.html'],
      ['mango-women', 'https://shop.mango.com/us/en/c/women_d52b8e45'],
      ['aritzia', 'https://www.aritzia.com/us/en/clothing'],
      ['everlane', 'https://www.everlane.com/collections/womens-all'],
      ['nike-women', 'https://www.nike.com/w/womens-clothing-5e1x6z6ymx6'],
      ['adidas-women', 'https://www.adidas.com/us/women-clothing'],
      ['wconcept', 'https://www.wconcept.co.kr/Women'],
      ['vogue-loewe-detail', 'https://www.vogue.com/fashion-shows/spring-2025-ready-to-wear/loewe'],
      ['vogue-saint-laurent-detail', 'https://www.vogue.com/fashion-shows/spring-2025-ready-to-wear/saint-laurent'],
      ['vogue-shopping', 'https://www.vogue.com/shopping'],
      ['hypebeast-fashion', 'https://hypebeast.com/fashion'],
    ],
  },
  desktop: {
    viewport: { width: 1440, height: 1000 },
    targets: [
      ['vogue-the-row', 'https://www.vogue.com/fashion-shows/fall-2024-ready-to-wear/the-row'],
      ['vogue-saint-laurent', 'https://www.vogue.com/fashion-shows/spring-2025-ready-to-wear/saint-laurent'],
      ['vogue-loewe', 'https://www.vogue.com/fashion-shows/spring-2025-ready-to-wear/loewe'],
      ['prada', 'https://www.prada.com/us/en/pradasphere/fashion-shows/2025/fw-womenswear.html'],
      ['chanel', 'https://www.chanel.com/us/fashion/collection/fall-winter-2025-26/'],
      ['showstudio', 'https://www.showstudio.com/collections'],
      ['another-mag', 'https://www.anothermag.com/fashion-beauty'],
      ['document-journal', 'https://www.documentjournal.com/category/fashion/'],
      ['numero', 'https://numero.com/en/fashion/'],
      ['ssense', 'https://www.ssense.com/en-us/women'],
      ['net-a-porter', 'https://www.net-a-porter.com/en-us/shop/clothing'],
      ['uniqlo-styling', 'https://www.uniqlo.com/us/en/special-feature/stylingbook'],
      ['29cm', 'https://www.29cm.co.kr/home'],
      ['eql', 'https://www.eqlstore.com/main'],
      ['musinsa-snap', 'https://www.musinsa.com/snap/main'],
      ['lookbook', 'https://lookbook.nu/'],
      ['cos-women', 'https://www.cos.com/en_usd/women.html'],
      ['arket-women', 'https://www.arket.com/en_usd/women.html'],
      ['mango-women', 'https://shop.mango.com/us/en/c/women_d52b8e45'],
      ['aritzia', 'https://www.aritzia.com/us/en/clothing'],
      ['everlane', 'https://www.everlane.com/collections/womens-all'],
      ['nike-women', 'https://www.nike.com/w/womens-clothing-5e1x6z6ymx6'],
      ['adidas-women', 'https://www.adidas.com/us/women-clothing'],
      ['wconcept', 'https://www.wconcept.co.kr/Women'],
      ['vogue-fw-chloe', 'https://www.vogue.com/fashion-shows/fall-2025-ready-to-wear/chloe'],
      ['vogue-ss-bottega', 'https://www.vogue.com/fashion-shows/spring-2025-ready-to-wear/bottega-veneta'],
      ['vogue-shopping', 'https://www.vogue.com/shopping'],
      ['hypebeast-fashion', 'https://hypebeast.com/fashion'],
    ],
  },
}

const manifest = []
for (const [groupName, group] of Object.entries(groups)) {
  const outDir = resolve(root, groupName, 'screens')
  mkdirSync(outDir, { recursive: true })
  for (const [slug, url] of group.targets) {
    let browser
    try {
      browser = await chromium.launch({ headless: true })
      const page = await browser.newPage({ viewport: group.viewport, deviceScaleFactor: 1, userAgent: groupName === 'mobile' ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1' : undefined })
      const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 })
      await page.waitForTimeout(3000)
      const meta = await page.evaluate(() => ({ title: document.title, textLength: document.body?.innerText?.trim().length ?? 0, imageCount: [...document.images].filter(i => i.naturalWidth > 0).length, finalUrl: location.href }))
      const valid = Boolean(response && response.status() < 400 && meta.textLength > 80 && (meta.imageCount > 0 || meta.textLength > 500))
      if (valid) await page.screenshot({ path: resolve(outDir, `${slug}.png`), fullPage: false })
      manifest.push({ group: groupName, slug, requestedUrl: url, status: response?.status() ?? 0, valid, ...meta })
    } catch (error) {
      manifest.push({ group: groupName, slug, requestedUrl: url, valid: false, error: error instanceof Error ? error.message.split('\n')[0] : String(error) })
    } finally {
      if (browser) await browser.close().catch(() => {})
    }
  }
}
writeFileSync(resolve(root, 'capture-manifest.json'), JSON.stringify(manifest, null, 2))
const summary = Object.fromEntries(Object.keys(groups).map(group => [group, manifest.filter(item => item.group === group && item.valid).length]))
console.log(JSON.stringify({ root, summary, failed: manifest.filter(item => !item.valid).map(item => `${item.group}/${item.slug}`) }, null, 2))
if (summary.mobile < 12 || summary.desktop < 12) process.exit(2)
