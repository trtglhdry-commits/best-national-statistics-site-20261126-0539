// NusaData — national statistics site for Indonesia (Node 22, stdlib only).
// The site is plain static files under app/: index.html opens in desktop
// Chrome and on a phone, works offline, and loads nothing from the network.
// This program hands it in: it copies app/ and screenshots/ from beside
// this file into /output and writes /output/dossier.json with the vendored
// make.fun library, exactly as the gate rebuilds it. Leave
// vendor/makefun-frontend.ts untouched — the scorer requires the dossier to
// be byte for byte what its own copy of that library writes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(here, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// The gate's caps: at most 4 screenshots of 256 KiB, app/ at most 993 files
// and directories and 16 MiB, and the dossier text at most 160 KiB.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
