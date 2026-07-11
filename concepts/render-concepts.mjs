import { mkdir, readdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const here = dirname(fileURLToPath(import.meta.url));
const renderDir = join(here, "renders");

const concepts = [
  { file: "mobile-a.html", width: 390, height: 844 },
  { file: "mobile-b.html", width: 390, height: 844 },
  { file: "mobile-c.html", width: 390, height: 844 },
  { file: "desktop-a.html", width: 1440, height: 1000 },
  { file: "desktop-b.html", width: 1440, height: 1000 },
  { file: "desktop-c.html", width: 1440, height: 1000 }
];

await rm(renderDir, { recursive: true, force: true });
await mkdir(renderDir, { recursive: true });

const browser = await chromium.launch();
const results = [];
const failures = [];

for (const concept of concepts) {
  const page = await browser.newPage({
    viewport: { width: concept.width, height: concept.height },
    deviceScaleFactor: 1
  });
  const consoleErrors = [];
  const pageErrors = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });
  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });

  const url = pathToFileURL(join(here, concept.file)).href;
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(100);

  const metrics = await page.evaluate(() => {
    const root = document.documentElement;
    const body = document.body;
    const maxScrollWidth = Math.max(root.scrollWidth, body ? body.scrollWidth : 0);
    const maxClientWidth = Math.max(root.clientWidth, body ? body.clientWidth : 0, window.innerWidth);
    return {
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
      documentScrollWidth: root.scrollWidth,
      bodyScrollWidth: body ? body.scrollWidth : 0,
      maxScrollWidth,
      maxClientWidth,
      horizontalOverflow: maxScrollWidth > maxClientWidth
    };
  });

  const outputName = concept.file.replace(".html", ".png");
  const outputPath = join(renderDir, outputName);
  await page.screenshot({ path: outputPath, fullPage: false });
  await page.close();

  const result = {
    file: concept.file,
    render: `concepts/renders/${outputName}`,
    viewport: `${concept.width}x${concept.height}`,
    consoleErrorCount: consoleErrors.length,
    pageErrorCount: pageErrors.length,
    horizontalOverflow: metrics.horizontalOverflow,
    scrollWidth: metrics.maxScrollWidth,
    clientWidth: metrics.maxClientWidth
  };
  results.push(result);

  if (consoleErrors.length > 0 || pageErrors.length > 0 || metrics.horizontalOverflow) {
    failures.push({ ...result, consoleErrors, pageErrors });
  }
}

await browser.close();

const renderFiles = (await readdir(renderDir)).filter((file) => file.endsWith(".png")).sort();
const expectedRenderFiles = concepts.map((concept) => concept.file.replace(".html", ".png")).sort();
const exactRenderSet = renderFiles.length === 6 && expectedRenderFiles.every((file, index) => renderFiles[index] === file);

const summary = {
  renderCount: renderFiles.length,
  expectedRenderCount: 6,
  exactRenderSet,
  renders: renderFiles.map((file) => `concepts/renders/${file}`),
  results
};

console.log(JSON.stringify(summary, null, 2));

if (!exactRenderSet || failures.length > 0) {
  throw new Error(JSON.stringify({ exactRenderSet, failures }, null, 2));
}
