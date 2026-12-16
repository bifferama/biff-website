import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const roots = ["src", "public", "README.md", "dist"];
const bannedEverywhere = [
  /musicbybiff/i,
  /485[-.\s]?0032/,
  /\(909\)\s*485/,
  /909[-.\s]?485[-.\s]?0032/,
  /100k/i,
  /100,000/,
  /lyricicm/i,
  /accomodate/i,
];
const bannedInBuild = [/\{\{subject\}\}/i, /\{\{possessive\}\}/i, /\{\{object\}\}/i, /\{\{reflexive\}\}/i];

const skipDir = new Set(["node_modules", ".git", "dist"]);

async function filesUnder(entry) {
  let info;
  try {
    info = await stat(entry);
  } catch {
    return [];
  }
  if (info.isFile()) return [entry];
  if (!info.isDirectory()) return [];
  const out = [];
  const entries = await readdir(entry);
  for (const name of entries) {
    if (skipDir.has(name) && entry !== "dist") continue;
    out.push(...(await filesUnder(path.join(entry, name))));
  }
  return out;
}

const targets = [];
for (const root of roots) {
  if (root === "dist") {
    targets.push(...(await filesUnder("dist")));
  } else {
    targets.push(...(await filesUnder(root)));
  }
}

const textExt = new Set([".html", ".css", ".js", ".mjs", ".ts", ".astro", ".txt", ".md", ".svg", ".json"]);
let failed = false;
for (const file of targets) {
  if (!textExt.has(path.extname(file))) continue;
  if (file.endsWith("check-no-private-contact.mjs")) continue;
  const text = await readFile(file, "utf8");
  for (const pattern of bannedEverywhere) {
    if (pattern.test(text)) {
      console.error(`Forbidden pattern ${pattern} in ${file}`);
      failed = true;
    }
  }
  if (file.startsWith("dist")) {
    for (const pattern of bannedInBuild) {
      if (pattern.test(text)) {
        console.error(`Unresolved pronoun token ${pattern} in ${file}`);
        failed = true;
      }
    }
  }
}

if (failed) process.exit(1);
console.log(`Private-contact scan ok (${targets.length} paths checked).`);
