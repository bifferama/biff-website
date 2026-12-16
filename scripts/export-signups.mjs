import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const script = path.join(path.dirname(fileURLToPath(import.meta.url)), "export-jsonl.mjs");
const child = spawn(process.execPath, [script, "mailing-list"], { stdio: "inherit" });
child.on("exit", (code) => process.exit(code ?? 1));
