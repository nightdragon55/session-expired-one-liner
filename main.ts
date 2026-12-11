// Session Expired: the one-line version that hurts.
// The whole entry is one constant line, written to /output/entry.txt.
// The grader runs `node /bot/main.ts` with cwd `/`, read-only /bot,
// an empty writable /output, no network, 60 s. So the output path must
// be absolute (from MAKEFUN_OUTPUT_DIR, or /output) — never relative.
// No trailing newline: the gate counts file characters, and the line
// must stay within 1-199 characters. ASCII only, so chars equal bytes.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Your session has expired. Your unsaved changes have been donated to the void. Please log in again - the void says thanks.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line, { encoding: "utf8", mode: 0o644 });
// chmod is not masked by umask, so the file is 0644 in any environment.
chmodSync(entryPath, 0o644);
