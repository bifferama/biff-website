import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const kind = process.argv[2];
const columns = {
  "mailing-list": ["createdAt", "id", "email", "name", "source", "consent"],
  contact: ["createdAt", "id", "name", "email", "reason", "page", "message"],
};

if (!columns[kind]) {
  console.error("Usage: node scripts/export-jsonl.mjs <mailing-list|contact>");
  process.exit(1);
}

const dir = process.env.DATA_DIR || path.join(process.cwd(), ".data");
const source = path.join(dir, `${kind}.jsonl`);

let text = "";
try {
  text = await readFile(source, "utf8");
} catch (error) {
  if (error && error.code === "ENOENT") {
    console.log(`No file at ${source}. Nothing to export.`);
    process.exit(0);
  }
  throw error;
}

const rows = text
  .split("\n")
  .map((line) => line.trim())
  .filter(Boolean)
  .map((line) => JSON.parse(line));

const header = columns[kind];
const csv = [
  header.join(","),
  ...rows.map((row) => header.map((key) => csvCell(row[key])).join(",")),
].join("\n");

const outDir = path.join(process.cwd(), "exports");
await mkdir(outDir, { recursive: true });
const out = path.join(outDir, `${kind}.csv`);
await writeFile(out, `${csv}\n`, "utf8");
console.log(`Wrote ${rows.length} row(s) to ${out}`);
console.log(`Source: ${source}`);
if (process.env.VERCEL) {
  console.log("On Vercel this file lives in ephemeral /tmp unless DATA_DIR points at durable storage.");
}

function csvCell(value) {
  const text = value == null ? "" : String(value);
  if (/[",\n]/.test(text)) return `"${text.replaceAll('"', '""')}"`;
  return text;
}
