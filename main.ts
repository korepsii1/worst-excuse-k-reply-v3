import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Where this program's own files live. The grader copies the repo to /bot
// (read-only) and launches `node /bot/main.ts` with cwd `/`, so the working
// directory tells us nothing — the file's own URL is the only anchor we can
// trust. MAKEFUN_BOT_DIR exists only to let a harness point elsewhere.
const repoRoot =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));

// Where the finished entry goes. Defaults to the grader's /output; a
// harness may redirect it with MAKEFUN_OUTPUT_DIR.
const outRoot = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const source = resolve(repoRoot, "entry.txt");
  const destination = resolve(outRoot, "entry.txt");

  // Copy the excuse verbatim, byte for byte — no trimming, no re-encoding,
  // no added newline: what ships is exactly what entry.txt holds.
  const excuse = readFileSync(source);
  mkdirSync(outRoot, { recursive: true });
  writeFileSync(destination, excuse);
}

main();
