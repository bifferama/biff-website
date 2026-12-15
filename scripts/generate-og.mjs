import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer-core";

const fontPath = path.join(
  "node_modules",
  "@fontsource",
  "lilita-one",
  "files",
  "lilita-one-latin-400-normal.woff2",
);
const bodyFont = path.join(
  "node_modules",
  "@fontsource",
  "montserrat",
  "files",
  "montserrat-latin-700-normal.woff2",
);
const display = (await readFile(fontPath)).toString("base64");
const sans = (await readFile(bodyFont)).toString("base64");

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face { font-family: "Lilita One"; src: url(data:font/woff2;base64,${display}) format("woff2"); font-weight: 400; }
  @font-face { font-family: Montserrat; src: url(data:font/woff2;base64,${sans}) format("woff2"); font-weight: 700; }
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
  body {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: linear-gradient(115deg, #c64d8e 0%, #89339b 28%, #1464cf 62%, #d67706 100%);
    color: #fff;
    font-family: Montserrat, sans-serif;
  }
  .top { padding: 72px 80px 0; }
  h1 {
    margin: 0;
    font-family: "Lilita One", sans-serif;
    font-size: 168px;
    line-height: 0.85;
    font-weight: 400;
    text-shadow: 10px 10px 0 #e07a74;
  }
  p { margin: 28px 0 0; font-size: 36px; letter-spacing: 0.08em; text-transform: uppercase; }
  .bar {
    background: #020751;
    padding: 28px 80px;
    font-size: 28px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
</style>
</head>
<body>
  <div class="top">
    <h1>B!FF</h1>
    <p>Pop · Soul · R&amp;B · Nashville</p>
  </div>
  <div class="bar">Singer-songwriter and keys</div>
</body>
</html>`;

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome-stable",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: "networkidle0" });
await mkdir("public/og", { recursive: true });
await page.screenshot({ path: "public/og/biff.png", type: "png" });
await browser.close();
console.log("Wrote public/og/biff.png");
