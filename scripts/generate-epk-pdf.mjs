import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";

const url = process.env.EPK_URL || "http://127.0.0.1:4321/epk/print";
const out = process.env.EPK_PDF || "public/epk/biff-epk.pdf";

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome-stable",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage();
await page.goto(url, { waitUntil: "networkidle0" });
await mkdir("public/epk", { recursive: true });
await page.pdf({
  path: out,
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: "0", right: "0", bottom: "0", left: "0" },
});
await browser.close();
console.log(`Wrote ${out} from ${url}`);
