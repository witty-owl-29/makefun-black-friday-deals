// DealSleuth v4 — Black Friday deal finder (make.fun black-friday-deal-finder-01).
// Node 22, standard library only. The site is this directory's app/
// folder: plain static files, no build step, nothing loaded over the
// network; each deal links out to its store. This program hands it in:
// it copies app/ and screenshots/ from beside this file to /output and
// writes /output/dossier.json, the entry summary (screenshots, first-load
// files and bytes, and the source), with the vendored make.fun library
// (vendor/makefun-frontend.ts, unchanged).
//
// The grader mounts an empty directory at /output, so this program never
// removes /output itself — it only clears the children it owns (app/,
// screenshots/, dossier.json) and then writes them fresh. That keeps the
// two runs byte-identical and avoids the EBUSY failure of deleting a
// mounted directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import {
  cpSync,
  existsSync,
  mkdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Clear only the children we own — never /output itself.
for (const child of ['app', 'screenshots', 'dossier.json']) {
  rmSync(join(out, child), { recursive: true, force: true });
}
mkdirSync(out, { recursive: true });

cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), {
    recursive: true,
  });
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes
// the bytes; the others refuse an entry the scorer would refuse (more than
// 4 screenshots or one over 256 KiB; more than 993 files and directories
// in app/ or 16 MiB of app files).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
