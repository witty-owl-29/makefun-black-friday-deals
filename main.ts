// main.ts — hands the DealSleuth entry in (Node 22, standard library only).
//
// The site itself is plain static files under app/: index.html plus its
// stylesheets and ES modules, no build step, nothing loaded over the
// network. This program copies app/ and screenshots/ from beside this
// file into the output directory and writes dossier.json there, using the
// kit's buildDossier from vendor/makefun-frontend.ts (left unchanged).
//
// The grader runs this with a read-only repository and an empty directory
// mounted at /output, so the program only ever creates the output
// directory and writes files inside it — it never removes the output
// directory itself or anything above it. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTreeIfPresent(name) {
  const source = join(repoRoot, name);
  if (existsSync(source)) {
    cpSync(source, join(outputDir, name), { recursive: true });
  }
}

// Create the output directory if it is missing; never delete it.
mkdirSync(outputDir, { recursive: true });
copyTreeIfPresent('app');
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
copyTreeIfPresent('screenshots');

// The scorer's own caps (see the competition's gate): text_max_bytes is
// the one that shapes the dossier bytes; the rest refuse an entry the
// scorer would refuse anyway (over 4 screenshots or one over 256 KiB;
// over 993 files and directories in app/ or 16 MiB of app files).
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
