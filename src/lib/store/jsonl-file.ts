import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";

/**
 * Where JSONL stores live.
 * Local and long-running Node: <project>/.data (or DATA_DIR).
 * Vercel: /tmp/biff-data, which is ephemeral and not a durable database.
 */
export function dataDirectory(): string {
  if (process.env.DATA_DIR) return process.env.DATA_DIR;
  if (process.env.VERCEL) return path.join("/tmp", "biff-data");
  return path.join(process.cwd(), ".data");
}

export function dataFile(name: string): string {
  return path.join(dataDirectory(), name);
}

export async function appendJsonl(file: string, record: unknown): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true });
  await appendFile(file, `${JSON.stringify(record)}\n`, "utf8");
}

export async function readJsonl<T>(file: string): Promise<T[]> {
  let text: string;
  try {
    text = await readFile(file, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
  const rows: T[] = [];
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    rows.push(JSON.parse(trimmed) as T);
  }
  return rows;
}
