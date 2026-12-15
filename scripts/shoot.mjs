import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";

const base = process.env.SITE || "http://127.0.0.1:4321";
const outDir = process.env.OUT || "/tmp/biff-shots";
await mkdir(outDir, { recursive: true });

const pages = [
  ["home", "/"],
  ["epk", "/epk/"],
  ["music", "/music/"],
  ["shows", "/shows/"],
  ["about", "/about/"],
  ["contact", "/contact/"],
  ["print", "/epk/print/"],
];
const widths = [390, 1440];

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome-stable",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

for (const width of widths) {
  const page = await browser.newPage();
  await page.setViewport({ width, height: width === 390 ? 844 : 900, deviceScaleFactor: 1 });
  for (const [name, path] of pages) {
    await page.goto(base + path, { waitUntil: "networkidle0" });
    await page.evaluate(() => document.fonts.ready);
    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      h1: document.querySelector("h1")?.textContent?.trim() ?? "",
    }));
    const file = `${outDir}/${name}-${width}.png`;
    await page.screenshot({ path: file, fullPage: true });
    console.log(name, width, metrics, file);
  }
  await page.close();
}

await browser.close();
